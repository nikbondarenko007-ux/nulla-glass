// Modified by Nulla Glass. Copy the last compatible filter while detached.
// Each width retains its own nodes. Never rebind a visible colour channel.
const sources = new WeakMap();

export function copyPrint(print,id,maps,night,melt,store) {
  const key=[night,melt,...maps.map(m=>m.scale)].join(':');
  const previous=sources.get(store);
  if (!previous || previous.key!==key || previous.print.el?.parentNode!==store) {
    sources.set(store,{key,print});
    return false;
  }
  const source=previous.print;
  const el=source.el.cloneNode(true);
  const images=el.querySelectorAll('feImage');
  const bends=el.querySelectorAll('feDisplacementMap');
  if (images.length!==maps.length || bends.length!==maps.length) return false;
  el.id=id;
  print.el=el;
  print.bends=source.bends.map(([value],i)=>[value,bends[i]]);
  print.pictures=maps.map((map,i)=>{
    const part=map.parts[0];
    images[i].setAttribute('href',part.url);
    return [map,part,images[i]];
  });
  store.appendChild(el);
  return true;
}
