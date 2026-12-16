'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import touch from '@/lib/touch';
import { useGSAP } from '@gsap/react';
import { FRONDS, frondPath } from '@/lib/frond';
gsap.registerPlugin(useGSAP);
const SLIDES = [['h1', 'Mist over the forest valley below the resort'], ['h2', 'A private villa pool in daylight'], ['h3', 'A villa at dusk with petals covering its pool'], ['h4', 'A couple on the lantern-lit Sky Terrace at night']];
const HOLD = 6, GROW = 1.5;
export default function Hero() {
  const root = useRef(null), go = useRef(() => {});
  useGSAP((_, safe) => {
    const el = root.current, frames = gsap.utils.toArray('.frame', el), leaf = el.querySelector('.leafage');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let at = 0, turn = 0, busy = false, seen = true, dead = false, want = null, timer;
    const zoom = (i) => { if (!still) gsap.fromTo(frames[i].firstElementChild, { scale: 1 }, { scale: 1.03, duration: HOLD + GROW * 2, ease: 'sine.inOut', force3D: true }); };
    const load = async (i) => { const pic = frames[i].querySelector('picture'); pic.querySelectorAll('[data-set]').forEach((s) => { s.srcset = s.dataset.set; s.removeAttribute('data-set'); }); const img = pic.querySelector('img'); if (img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; } try { await img.decode(); } catch {} };
    const wait = () => { clearTimeout(timer); timer = setTimeout(() => change(), HOLD * 1000); };
    const change = safe(async (to) => {
      if (dead) return;
      if (busy || !seen || document.hidden) return wait();
      busy = true;
      const next = to ?? (at + 1) % frames.length;
      await load(next);
      if (dead) return;
      const a = frames[at], b = frames[next], shape = FRONDS[turn++ % FRONDS.length];
      const finish = () => { gsap.set(b, { clipPath: 'none', zIndex: 1 }); gsap.set(a, { opacity: 0, zIndex: 0 }); leaf.style.display = 'none'; gsap.killTweensOf(a.firstElementChild); at = next; busy = false; load((next + 1) % frames.length); if (want !== null && want !== at) { const w = want; want = null; clearTimeout(timer); change(w); } else { want = null; wait(); } };
      if (still) { gsap.set(b, { zIndex: 2 }); gsap.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.3, onComplete: finish }); return; }
      const w = el.clientWidth, h = el.clientHeight, g = { t: 0 };
      gsap.set(b, { clipPath: 'inset(100%)', opacity: 1, zIndex: 3 });
      leaf.style.clipPath = 'inset(100%)'; leaf.style.display = 'block';
      zoom(next);
      gsap.to(g, { t: 1, duration: GROW, ease: 'sine.inOut', onUpdate: () => { leaf.style.clipPath = frondPath(shape, Math.min(1, g.t * 1.12 + 0.07), w, h); b.style.clipPath = frondPath(shape, g.t, w, h); }, onComplete: finish });
    });
    go.current = (i) => { if (busy) { want = i; return; } clearTimeout(timer); if (i === at) wait(); else change(i); };
    zoom(0);
    const idle = setTimeout(() => load(1), 1800);
    wait();
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.2 });
    io.observe(el);
    return () => { dead = true; clearTimeout(timer); clearTimeout(idle); io.disconnect(); };
  }, { scope: root });
  return <section className="hero" id="home" ref={root} aria-label="TanaDewa Resort Ubud" {...touch((v) => go.current(+v))}>
    <div className="frames">{SLIDES.map(([n, alt], i) => {
      const k = i ? 'data-set' : 'srcSet';
      return <div className="frame" key={n} style={{ opacity: i ? 0 : 1, zIndex: i ? 0 : 1 }} aria-hidden={i ? 'true' : undefined}><div className="zoom"><picture>
        <source media="(max-width: 640px)" type="image/avif" {...{ [k]: `/img/${n}-m.avif` }} /><source media="(max-width: 640px)" type="image/webp" {...{ [k]: `/img/${n}-m.webp` }} /><source type="image/avif" {...{ [k]: `/img/${n}.avif` }} />
        <img {...(i ? { 'data-src': `/img/${n}.webp` } : { src: `/img/${n}.webp`, fetchPriority: 'high' })} width="1920" height="1080" alt={i ? '' : alt} className={n} /></picture></div></div>;
    })}<div className="leafage" /></div>
    <div className="shade" />
    <div className="copy"><h1>A hilltop hideaway in the <span data-touch="0">Ubud forest</span></h1><p>Suites and <span className="touch" data-touch="1">private pool villas</span> above a <span className="touch" data-touch="0">winding river</span> and rice paddies, ten minutes from Ubud town.</p>
      <div className="row"><a className="btn" data-touch="3" href="#book">Plan your stay</a><a className="btn line" data-touch="2" href="#stay">See the rooms</a></div></div>
  </section>;
}
