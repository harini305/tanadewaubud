'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
// How each photo uncovers: data-reveal="up" and so on.
const COVER = {
  up: ['ellipse(75% 0% at 50% 100%)', 'ellipse(150% 150% at 50% 100%)'],
  down: ['ellipse(75% 0% at 50% 0%)', 'ellipse(150% 150% at 50% 0%)'],
  left: ['ellipse(0% 75% at 0% 50%)', 'ellipse(150% 150% at 0% 50%)'],
  right: ['ellipse(0% 75% at 100% 50%)', 'ellipse(150% 150% at 100% 50%)'],
  open: ['inset(0% 50% 0% 50%)', 'inset(0% 0% 0% 0%)'],
};
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const wide = innerWidth > 899, pend = new Map(), splits = new Set();
      const play = (el) => { const go = pend.get(el); if (!go) return; pend.delete(el); go(); };
      // Headings and fixed paragraphs rise line by line. Text that changes with the cursor is never split.
      const lines = (el, delay) => {
        gsap.set(el, { opacity: 1 });
        const tall = el.offsetHeight;
        const s = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line' });
        // If splitting would move a word or full stop onto another line, the whole paragraph rises instead.
        if (Math.abs(el.offsetHeight - tall) > 6) { s.revert(); gsap.from(el, { y: 36, opacity: 0, duration: 0.9, delay, ease: 'power3.out', clearProps: 'transform,opacity' }); return; }
        splits.add(s);
        gsap.from(s.lines, { yPercent: 110, duration: el.matches('h2') ? 1.1 : 0.9, stagger: el.matches('h2') ? 0.12 : 0.07, delay, ease: 'power3.out', onComplete: () => { s.revert(); splits.delete(s); } });
      };
      const arm = (el, i, go) => {
        pend.set(el, go);
        const run = () => play(el);
        if (wide) ScrollTrigger.create({ trigger: el.closest('.sec'), start: 'top 70%', once: true, onEnter: () => gsap.delayedCall(i * 0.11, run) });
        else ScrollTrigger.create({ trigger: el.closest('.cards') || el, start: 'top 90%', once: true, onEnter: run });
      };
      document.querySelectorAll('.sec').forEach((sec) => {
        if (sec.getBoundingClientRect().top < innerHeight * 0.9) return;
        sec.querySelectorAll('[data-rise]').forEach((el, i) => {
          const text = el.matches('h2,p') ? [el] : [...el.children].filter((c) => c.matches('h2') || (el.matches('.text') && c.matches('p:not(.note)')));
          const rest = text[0] === el ? [] : text.length || el.matches('.list') ? [...el.children].filter((c) => !text.includes(c)).flatMap((c) => (c.matches('ul') ? [...c.children] : [c])) : [el];
          gsap.set(text, { opacity: 0 }); gsap.set(rest, { opacity: 0, y: 36 });
          arm(el, i, () => {
            text.forEach((t, n) => lines(t, n * 0.18));
            gsap.to(rest, { opacity: 1, y: 0, duration: 0.85, delay: text.length * 0.2, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity' });
          });
        });
        sec.querySelectorAll('[data-reveal]').forEach((el, i) => {
          const [from, to] = COVER[el.dataset.reveal], img = el.dataset.reveal === 'open' ? null : el.querySelector('img');
          gsap.set(el, { clipPath: from }); if (img) gsap.set(img, { scale: 1.25 });
          arm(el, i * 1.5, () => {
            gsap.to(el, { clipPath: to, duration: 1.35, ease: 'power3.inOut', clearProps: 'clipPath' });
            if (img) gsap.to(img, { scale: 1, duration: 1.8, ease: 'power3.out', clearProps: 'transform' });
          });
        });
        sec.querySelectorAll('[data-deal]').forEach((el, i) => {
          gsap.set(el, { y: 90, rotation: i % 2 ? 5 : -5, opacity: 0 });
          arm(el, 2 + i * 1.2, () => gsap.to(el, { y: 0, rotation: 0, opacity: 1, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity' }));
        });
      });
      // The day passes: the glow sinks in each section and the gaps take the colour of the hour.
      document.querySelectorAll('.glow').forEach((g, n) => { if (wide) gsap.fromTo(g, { yPercent: -18 + n * 12 }, { yPercent: 14 + n * 12, ease: 'none', scrollTrigger: { trigger: g.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }); });
      const hours = ['#E6ECE3', '#F7ECD5', '#EBCB92', '#6E3A1C', '#274A4C', '#2A170C'];
      document.documentElement.classList.add('day');
      gsap.utils.toArray('main > .sec').forEach((s, n) => { if (n) gsap.fromTo(document.body, { backgroundColor: hours[n - 1] }, { backgroundColor: hours[n], ease: 'none', immediateRender: false, scrollTrigger: { trigger: s, start: 'top bottom', end: 'top top+=88', scrub: true } }); });
      // Failsafe: anything fully on screen that has not been revealed shows itself.
      const check = setInterval(() => {
        pend.forEach((_, el) => { if (!el.isConnected) { pend.delete(el); return; } const r = el.getBoundingClientRect(), top = el.closest('.sec').getBoundingClientRect().top; if (r.bottom > 0 && (r.bottom < innerHeight || top < innerHeight * 0.5)) if (wide || r.top < innerHeight) play(el); });
        if (!pend.size) clearInterval(check);
      }, 1500);
      return () => { document.documentElement.classList.remove('day'); clearInterval(check); splits.forEach((s) => s.revert()); };
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  });
  return null;
}
