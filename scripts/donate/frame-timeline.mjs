// Nulla Glass local lab. Read just FrameTimeline + clock snapshots from an
// uncompressed Perfetto stream. No trace, layer names or screenshots are saved.
// Field numbers: protos/perfetto/trace/{trace_packet,clock_snapshot}.proto
// and android/frame_timeline_event.proto (Perfetto v48.1).
import { execFile } from 'node:child_process';

function* fields(bytes) {
  let pos = 0;
  function uint() {
    let value = 0, weight = 1;
    for (let n = 0; n < 10 && pos < bytes.length; n++) {
      const byte = bytes[pos++];
      value += (byte & 127) * weight;
      if (byte < 128) return value;
      weight *= 128;
    }
    throw Error('Invalid trace integer');
  }
  while (pos < bytes.length) {
    const tag = uint(), wire = tag & 7, key = tag >>> 3;
    if (!key || ![0, 1, 2, 5].includes(wire)) throw Error('Invalid trace field');
    if (!wire) { yield [key, uint()]; continue; }
    const size = wire === 2 ? uint() : wire === 1 ? 8 : 4;
    if (pos + size > bytes.length) throw Error('Truncated trace');
    yield [key, bytes.subarray(pos, pos + size)];
    pos += size;
  }
}
const unpack = bytes => Object.fromEntries(fields(bytes));

export function timeline(bytes, timeOrigin) {
  const ends = new Map(), displays = new Map(), surfaces = [], names = new Set();
  let epoch;
  for (const [key, payload] of fields(bytes)) {
    if (key !== 1) continue;
    const packet = unpack(payload);
    if (packet[6]) {
      const clocks = {};
      for (const [field, value] of fields(packet[6])) if (field === 1) {
        const clock = unpack(value);
        clocks[clock[1]] = clock[2];
      }
      if (clocks[1] && clocks[6]) {
        const offset = (clocks[1] - clocks[6]) / 1e6;
        if (epoch !== undefined && Math.abs(offset - epoch) > 2) throw Error('Clock discontinuity');
        epoch = offset;
      }
    }
    if (!packet[76]) continue;
    if (packet[58] && packet[58] !== 6) throw Error('Expected BOOTTIME');
    const event = unpack(packet[76]), ms = packet[8] / 1e6;
    if (event[5]) ends.set(unpack(event[5])[1], ms);
    if (event[2]) {
      const display = unpack(event[2]);
      displays.set(display[2], display);
    }
    if (event[4]) {
      const surface = unpack(event[4]), layer = surface[5]?.toString();
      if (!layer?.includes('com.android.chrome/ChromeChildSurface') || !surface[11]) continue;
      names.add(layer);
      surfaces.push({start:ms, token:surface[3], present:surface[6]});
    }
  }
  if (!Number.isFinite(epoch) || names.size !== 1) throw Error('Missing clock or ambiguous Chrome surface');
  const shown = new Set(), dropped = [];
  for (const {start, token, present} of surfaces) {
    if (present === 4) dropped.push(start + epoch - timeOrigin);
    const display = displays.get(token);
    if (![1,2,3].includes(present) || ![1,2,3].includes(display?.[4])) continue;
    const end = ends.get(display[1]);
    if (end !== undefined) shown.add(end + epoch - timeOrigin);
  }
  if (!shown.size) throw Error('No matched Chrome display frames');
  return {shown:[...shown].sort((a,b)=>a-b), dropped};
}

export function capture() {
  const config = 'buffers: { size_kb: 4096 } duration_ms: 11000 ' +
    'data_sources: { config: { name: "android.surfaceflinger.frametimeline" } }';
  return new Promise((resolve,reject)=>{
    execFile('adb',['exec-out',`echo '${config}' | perfetto --txt -c - -o - 2>/dev/null`],
      {encoding:'buffer', maxBuffer:8e6, timeout:16000, windowsHide:true},
      (error, bytes) => error ? reject(error) : resolve(bytes));
  });
}
