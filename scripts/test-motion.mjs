import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source=readFileSync(new URL('../public/portfolio-motion.js',import.meta.url),'utf8');
function fixture(reduced=false) {
  const el=(id,top=0,href=null)=>({id,top,href,classes:new Set(),attrs:new Map(),styles:new Map(),callbacks:new Map(),
    getBoundingClientRect(){return {top:this.top,height:76,width:360,left:0}},
    classList:{},style:{},getAttribute(){return this.href},setAttribute(k,v){this.attrs.set(k,v)},removeAttribute(k){this.attrs.delete(k)},addEventListener(k,v){this.callbacks.set(k,v)}});
  function wire(e) {
    e.classList={add:(c)=>e.classes.add(c),remove:(c)=>e.classes.delete(c),toggle:(c,v)=>v?e.classes.add(c):e.classes.delete(c)};
    e.style={setProperty:(k,v)=>e.styles.set(k,v),removeProperty:(k)=>e.styles.delete(k)};
    return e;
  }
  const main=wire(el('main')), header=wire(el('header')), portrait=wire(el('portrait')), root=wire(el('root'));
  root.scrollHeight=3000;
  const sections=['home','work','experience','skills','contact'].map((id,i)=>wire(el(id,i*500)));
  const nav=sections.slice(1).map(e=>wire(el('',0,'#'+e.id)));
  const cards=[wire(el('a',100)),wire(el('b',1000))];
  const media={matches:reduced,addEventListener(n,f){this.change=f}};
  const document={getElementById:id=> id==='main'?main:sections.find(s=>s.id===id),
    querySelector:s=>s==='.site-header'?header:s==='.portrait-panel'?portrait:null,
    querySelectorAll:s=>s.startsWith('.main-nav')?nav:cards,documentElement:root};
  const window={matchMedia:q=>q.includes('prefers-reduced')?media:{matches:true},innerHeight:800,scrollY:0,addEventListener(){}};
  class MockIntersectionObserver{
    static instances=[];
    constructor(cb){this.cb=cb;this.observed=new Set();MockIntersectionObserver.instances.push(this)}
    observe(t){this.observed.add(t)} unobserve(t){this.observed.delete(t)} disconnect(){this.observed.clear()}
  }
  window.IntersectionObserver=MockIntersectionObserver;
  vm.runInNewContext(source,{document,window,IntersectionObserver:MockIntersectionObserver,requestAnimationFrame:f=>{f();return 1}});
  return {root,header,cards,nav,portrait,media,window,observer:MockIntersectionObserver.instances[0]};
}
const normal=fixture();
assert(normal.root.classes.has('motion-enhanced'));
assert(!normal.cards[0].classes.has('reveal-pending'),'initial viewport must remain visible');
assert(normal.cards[1].classes.has('reveal-pending'));
normal.observer.cb([{isIntersecting:true,target:normal.cards[1]}]);
assert(normal.cards[1].classes.has('reveal-visible'));
assert(!normal.cards[1].classes.has('reveal-pending'));
assert.equal(normal.header.styles.get('--scroll-progress'),'0.0000');
normal.portrait.callbacks.get('pointermove')({clientX:300,clientY:30});
assert(normal.portrait.styles.has('--tilt-x'));
normal.portrait.callbacks.get('pointerleave')();
assert(!normal.portrait.styles.has('--tilt-x'));
normal.media.change({matches:true});
assert(!normal.root.classes.has('motion-enhanced'));
const reduced=fixture(true);
assert(!reduced.root.classes.has('motion-enhanced'));
assert(!reduced.cards.some(c=>c.classes.has('reveal-pending')));
assert.equal(reduced.observer,undefined);
console.log('Motion checks passed: initial visibility, reveal, progress, tilt, reduced motion.');
