/* Always open at the start of the journey. Menu links move the page without changing the address. */
{
try{history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search)}catch{}
let moved=false;
for(const e of ['wheel','touchstart','keydown','pointerdown'])addEventListener(e,()=>{moved=true},{once:true,passive:true});
const toStart=()=>{if(!moved)scrollTo({top:0,behavior:'instant'})};
toStart();addEventListener('load',()=>{toStart();requestAnimationFrame(toStart)});
$$('a[href^="#"]:not(#again)').forEach(a=>a.addEventListener('click',e=>{
 const s=$(a.getAttribute('href'));if(!s)return;e.preventDefault();
 const i=els.findIndex(x=>s==x||s.contains(x));
 scrollTo({top:i>0?keys[i]+(mob?innerHeight*.06:0):0,behavior:'instant'});
 s.tabIndex=-1;s.focus({preventScroll:true});
}));
}
