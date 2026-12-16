'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Swap from './Swap';
import touch from '@/lib/touch';
import Panel from './Panel';
import { EMAIL, FAQS, OFFERS, ROOMS, VENUES, WA } from '@/lib/data';
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Makassar' }).format(new Date());
const nice = (d) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d + 'T00:00:00Z'));
const EMPTY = { item: 'Spa treatment', room: '', in: '', out: '', guests: '2', venue: 'TanaRasa', time: '19:00', size: '1-20', offer: '', name: '', note: '' };
const VIEW = { stay: ['poolnight', 'The resort pool lit up at night'], table: ['dinner', 'Dinner for two on the restaurant terrace'], activity: ['spa', 'Two guests having a massage side by side'], wedding: ['wed2', 'White chairs set for a garden ceremony'] };
export default function Book() {
  const [kind, setKind] = useState('stay'), [f, setF] = useState(EMPTY), [err, setErr] = useState({}), [day, setDay] = useState(null), [o, setO] = useState(0);
  const form = useRef(null);
  useEffect(() => {
    setDay(today());
    const on = (e) => {
      const a = e.target.closest?.('[data-book]'); if (!a) return;
      const [k, room, ...note] = a.dataset.book.split(':');
      setKind(k); setErr({}); setF((x) => ({ ...x, room: room || x.room, ...(note.length && { [k === 'activity' ? 'item' : 'note']: note.join(':') }) }));
    };
    document.addEventListener('click', on); return () => document.removeEventListener('click', on);
  }, []);
  // Before the browser knows the date, only offers with a long booking window are shown.
  const offers = useMemo(() => OFFERS.filter((x) => (day ? x.from <= day && day <= x.to : x.from === '2026-01-01')), [day]);
  const offer = offers[o % Math.max(1, offers.length)];
  const put = (k) => (e) => { setF((x) => ({ ...x, [k]: e.target.value })); setErr((x) => ({ ...x, [k]: undefined })); };
  const check = () => {
    const x = {};
    if (!f.name.trim()) x.name = 'Please add your name.';
    if (!f.in) x.in = 'Please choose a date.'; else if (day && f.in < day) x.in = 'Please choose a future date.';
    if (kind === 'stay') { if (!f.out) x.out = 'Please choose a date.'; else if (f.in && f.out <= f.in) x.out = 'Choose a date after arrival.'; }
    setErr(x);
    const first = Object.keys(x).sort((p, q) => ['in', 'out', 'name'].indexOf(p) - ['in', 'out', 'name'].indexOf(q))[0];
    if (first) form.current.querySelector(`[name="${first}"]`).focus();
    return !first;
  };
  const message = () => {
    const l = [`Hello TanaDewa Ubud, I'm ${f.name.trim()}.`];
    if (kind === 'stay') { const r = ROOMS.find((x) => x.id === f.room); l.push("I'd like to ask about a stay.", `Room: ${r ? r.name : 'Please advise'}`, `Arrival: ${nice(f.in)}`, `Departure: ${nice(f.out)}`, `Guests: ${f.guests}`); if (f.offer) l.push(`Offer: ${f.offer}`); }
    if (kind === 'table') l.push("I'd like to reserve a table.", `Place: ${f.venue}`, `Date: ${nice(f.in)} at ${f.time}`, `Guests: ${f.guests}`);
    if (kind === 'wedding') l.push("I'd like to ask about a wedding.", `Date: ${nice(f.in)}`, `Participants: ${f.size}`);
    if (kind === 'activity') l.push(`I'd like to ask about: ${f.item.trim() || 'an activity'}`, `Date: ${nice(f.in)}`, `Guests: ${f.guests}`);
    if (f.note.trim()) l.push(f.note.trim());
    return l.join('\n');
  };
  const send = (e) => { e.preventDefault(); if (check()) window.open(`https://wa.me/${WA}?text=${encodeURIComponent(message())}`, '_blank', 'noopener'); };
  const mail = () => { if (check()) location.href = `mailto:${EMAIL}?subject=${encodeURIComponent({ stay: 'Stay', table: 'Table', wedding: 'Wedding', activity: 'Activity' }[kind] + ' enquiry')}&body=${encodeURIComponent(message())}`; };
  const field = (k, label, el) => <label className={`${err[k] ? 'bad' : ''} ${['name', 'note', 'item'].includes(k) ? 'full' : ''}`}><span>{label}</span>{el}{err[k] && <em id={`e-${k}`} role="alert">{err[k]}</em>}</label>;
  const aria = (k) => ({ name: k, value: f[k], onChange: put(k), 'aria-invalid': err[k] ? true : undefined, 'aria-describedby': err[k] ? `e-${k}` : undefined });
  // Once a visitor has started typing, only a click changes the form.
  const feel = (v) => { if (v === 'offer') setO((x) => (x + 1) % offers.length); else if (!f.name && !f.in && !f.note) { setKind(v); setErr({}); } };
  return <section className="sec book" id="book" {...touch(feel)}>
    <div className="photo night" data-reveal="up"><Swap className="fill" pic={VIEW[kind]} sizes="(max-width:899px) 100vw, 34vw" pos="60% 50%" /></div>
    <div className="side-info"><h2 data-rise>Plan your stay</h2>
      <div className="offer" data-rise>{offer && <><p className="save">Save up to {offer.save}</p><h3>{offer.name}</h3><p>Book by {nice(offer.to)}.</p>
        <div className="row"><button type="button" className="btn" onClick={() => { setKind('stay'); setF((x) => ({ ...x, offer: offer.name })); form.current.scrollIntoView({ block: 'nearest' }); }}>{f.offer === offer.name ? 'Added' : 'Add this offer'}</button>
          <Panel label="Details" title={offer.name} key={offer.id}><p>Save up to {offer.save}. Book by {nice(offer.to)}. Stay {offer.stay}.</p><ul className="ticks">{offer.list.map((x) => <li key={x}>{x}</li>)}</ul>{offer.note && <p>{offer.note}</p>}<p>Terms and conditions apply. Some rates are for SONO Asia Members; our team will confirm yours.</p></Panel>
          <button type="button" className="link" data-touch="offer" onClick={() => setO((o + 1) % offers.length)}>Next offer</button></div></>}</div>
      <address data-rise><a href="tel:+62361981555">+62 361 981 555</a><a href="tel:+6281805981555">+62 818 0598 1555</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <Panel label="Good to know" title="Good to know"><dl className="faq">{FAQS.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl></Panel></address>
    </div>
    <form ref={form} onSubmit={send} noValidate data-rise><h3>What can we arrange?</h3>
      <fieldset className="kinds"><legend className="sr">What would you like to arrange?</legend>{[['stay', 'Stay'], ['table', 'Table'], ['activity', 'Activity'], ['wedding', 'Wedding']].map(([k, t]) => <label key={k} data-touch={k}><input type="radio" name="kind" value={k} checked={kind === k} onChange={() => { setKind(k); setErr({}); }} /><span>{t}</span></label>)}</fieldset>
      <div className="fields">
        {kind === 'stay' && <>{field('room', 'Room', <select {...aria('room')}><option value="">Not sure yet</option>{ROOMS.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select>)}
          {field('guests', 'Guests', <select {...aria('guests')}>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}</select>)}
          {field('in', 'Arrival', <input type="date" min={day || undefined} {...aria('in')} />)}{field('out', 'Departure', <input type="date" min={f.in || day || undefined} {...aria('out')} />)}</>}
        {kind === 'table' && <>{field('venue', 'Place', <select {...aria('venue')}>{VENUES.map((v) => <option key={v.id} value={v.name}>{v.name}, {v.hours}</option>)}</select>)}
          {field('guests', 'Guests', <select {...aria('guests')}>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}</select>)}
          {field('in', 'Date', <input type="date" min={day || undefined} {...aria('in')} />)}{field('time', 'Time', <input type="time" {...aria('time')} />)}</>}
        {kind === 'activity' && <>{field('item', 'Treatment or activity', <input type="text" {...aria('item')} />)}{field('in', 'Date', <input type="date" min={day || undefined} {...aria('in')} />)}{field('guests', 'Guests', <select {...aria('guests')}>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}</select>)}</>}
        {kind === 'wedding' && <>{field('in', 'Date', <input type="date" min={day || undefined} {...aria('in')} />)}{field('size', 'Participants', <select {...aria('size')}>{['1-20', '21-50', '51-100', '100+'].map((n) => <option key={n}>{n}</option>)}</select>)}</>}
        {field('name', 'Your name', <input type="text" autoComplete="name" {...aria('name')} />)}
        {field('note', 'Anything else?', <textarea rows="2" {...aria('note')} />)}
      </div>
      {f.offer && kind === 'stay' && <p className="picked">{f.offer}<button type="button" className="link" onClick={() => setF((x) => ({ ...x, offer: '' }))}>Remove</button></p>}
      <div className="row"><button className="btn" type="submit">Send on WhatsApp</button><button type="button" className="link" onClick={mail}>Send by email</button></div>
    </form>
  </section>;
}
