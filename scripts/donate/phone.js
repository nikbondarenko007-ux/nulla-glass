// Opt-in local measurement. No storage, network, or overlay while sampling.
(() => {
  let pending, restore;
  const runs = [];
  const opts = {capture:true, passive:true};
  function start(e) {
    const item=e.target.closest?.('.nd-tabs.lg-tabs [data-lg-item]');
    if (!item || !e.isPrimary || item.hasAttribute('data-lg-on')) return;
    const bar=item.closest('.nd-tabs');
    const from=bar.querySelector('[data-lg-on]');
    if (!from || !bar.isConnected) return;
    restore?.();
    const run=pending={last:performance.now(),max:0,count:0,first:0,slow:0,peak:0};
    const began=run.last;
    const drop=globalThis.LiquidGlass?.glass.get(bar)?.drop;
    if (drop) {
      const tick=drop.tick, own=Object.hasOwn(drop,'tick');
      function measured(dt){
        const t=performance.now();
        const more=tick.call(this,dt);
        run.peak=Math.max(run.peak,performance.now()-t);
        return more;
      }
      drop.tick=measured;
      restore=()=>{
        if (drop.tick===measured) {
          if (own) drop.tick=tick;
          else delete drop.tick;
        }
        restore=undefined;
      };
    }
    function frame(){
      if (pending!==run) return;
      if (document.hidden || !bar.isConnected) {restore?.();return;}
      const now=performance.now();
      if (!run.count++) run.first=now-began;
      else if (now-run.last>18) run.slow++;
      run.max=Math.max(run.max,now-run.last);
      run.last=now;
      if (now-began<900) return requestAnimationFrame(frame);
      pending=null;
      restore?.();
      if (!item.hasAttribute('data-lg-on')) return;
      const label=el=>el.textContent.trim().replace('Telegram Stars','Stars');
      runs.push([label(from),label(item),Math.round(run.first),Math.round(run.max),run.slow,run.count-1,run.peak]);
      if (runs.length===4) {
        removeEventListener('pointerdown',start,true);
        const out=document.createElement('dialog');
        out.style.cssText='padding:18px;border:0;border-radius:18px;max-width:88vw;font:14px/1.6 system-ui;background:white;color:#172033';
        const title=document.createElement('strong');
        title.textContent='Nulla Glass · интервалы кадров';
        out.append(title);
        const hint=document.createElement('p');
        hint.textContent='До первого кадра / максимум · паузы свыше 18 мс / всего · пик JS линзы за 900 мс';
        out.append(hint);
        for(const [a,b,first,max,slow,total,peak] of runs){
          const row=document.createElement('div');
          row.textContent=a+' → '+b+'   '+first+' / '+max+' мс · '+slow+'/'+total;
          if (peak) row.textContent+=' · '+peak.toFixed(1)+' мс';
          out.append(row);
        }
        const close=document.createElement('button');
        close.textContent='Закрыть';
        close.style.cssText='margin-top:16px;padding:10px;background:#eff2fa;color:#172033;border:0;border-radius:10px';
        close.onclick=()=>out.remove();
        out.append(close);document.body.append(out);out.showModal();
      }
    }
    requestAnimationFrame(frame);
  }
  addEventListener('pointerdown',start,opts);
})();
