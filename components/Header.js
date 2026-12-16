'use client';
import { useEffect, useState } from 'react';
const LINKS = [['resort', 'Resort'], ['stay', 'Stay'], ['experiences', 'Experiences'], ['spa', 'Spa'], ['dine', 'Dine']];
export default function Header() {
  const [now, setNow] = useState('home'), [open, setOpen] = useState(false);
  useEffect(() => {
    history.scrollRestoration = 'manual';
    if (!location.hash) scrollTo(0, 0);
    let raf = 0;
    const secs = [...document.querySelectorAll('main > section')];
    const read = () => { raf = 0; const line = document.querySelector('.top').offsetHeight + 34; let id = 'home'; for (const s of secs) if (s.getBoundingClientRect().top <= line) id = s.id; setNow(id); };
    const on = () => { raf = raf || requestAnimationFrame(read); };
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); read();
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [open]);
  const away = now === 'book' && !open;
  return <header className={`top ${open ? 'open' : ''} ${away ? 'away' : ''}`} data-at={now}>
    <a href="#home" className="brand" aria-label="TanaDewa Resort Ubud, back to top" onClick={() => setOpen(false)}><img src="/img/logo-white.webp" width="413" height="178" alt="" className="on-dark" /><img src="/img/logo.webp" width="413" height="178" alt="" className="on-light" /></a>
    <nav id="menu" aria-label="Main">{LINKS.map(([id, t]) => <a key={id} href={'#' + id} aria-current={now === id ? 'true' : undefined} onClick={() => setOpen(false)}>{t}</a>)}<a href="#book" className="btn" onClick={() => setOpen(false)}>Book</a></nav>
    <button type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
  </header>;
}
