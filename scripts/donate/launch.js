// Local Donate only. The launch screen is opaque even while its canvas fades.
// No timer extends the splash, but raster work can delay its dismissal.
export function prepareReturn(tabs) {
  const {el,drop}=tabs, cover=document.getElementById('nd-launch');
  if (!cover || !el.matches('#topup .nd-tabs') || tabs.way!=='live' ||
      new URLSearchParams(location.search).get('warm')!=='1') return;
  const store=el.closest('.store');
  if (!store || cover.parentElement!==document.body || !store.inert || store.style.visibility) return;
  let painted=false, frame, restore;
  const observer=new MutationObserver(()=>{
    if (!cover.isConnected || !el.isConnected) finish();
  });
  observer.observe(document.body,{childList:true});
  function finish(){
    observer.disconnect();
    cancelAnimationFrame(frame);
    if (!painted) return;
    painted=false;
    store.style.removeProperty('visibility');
    restore();
    if (!tabs.dead && tabs.drop===drop) {
      drop.draw();
      tabs.settle();
    }
  }
  function start(){
    if (!cover.isConnected || !store.inert || tabs.dead || !el.isConnected ||
        tabs.drop!==drop || tabs.p || drop.busy || tabs.on!==0) return finish();
    if (!cover.classList.contains('leaving')) {
      frame=requestAnimationFrame(start);
      return;
    }
    const css=getComputedStyle(cover), box=cover.getBoundingClientRect();
    if (getComputedStyle(store).visibility!=='hidden' || css.visibility!=='visible' ||
        css.opacity!=='1' || css.backgroundColor!=='rgb(17, 17, 17)' ||
        box.left>0 || box.top>0 || box.right<innerWidth || box.bottom<innerHeight ||
        !drop.placed || !drop.pane?.b) return finish();
    const {w,up,m}=drop, axes=[w,up,m.ex,m.ey], saved=axes.map(a=>({...a}));
    painted=true;
    store.style.visibility='visible';
    restore=()=>axes.forEach((a,i)=>Object.assign(a,saved[i]));
    try {
      tabs.live();
      w.jump(Math.ceil(w.x/10)*10+10);
      up.jump(.92);m.ex.jump(-.16);m.ey.jump(.14);
      drop.draw();
    } catch (error) {
      finish();
      throw error;
    }
  }
  frame=requestAnimationFrame(start);
}
