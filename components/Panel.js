'use client';
import { useEffect, useId, useRef, useState } from 'react';
// A button that opens a side panel. Content is only rendered once opened.
export default function Panel({ label, title, className = 'link', touch, children }) {
  const [on, setOn] = useState(false);
  const ref = useRef(null), id = useId();
  useEffect(() => { if (on && !ref.current.open) ref.current.showModal(); }, [on]);
  const close = () => ref.current.close();
  return <>
    <button type="button" className={className} data-touch={touch} onClick={() => setOn(true)}>{label}</button>
    {on && <dialog ref={ref} className="panel" aria-labelledby={id} onClose={() => setOn(false)} onClick={(e) => { if (e.target === ref.current || e.target.closest('a[href^="#"]')) close(); }}>
      <div className="panel-in"><div className="panel-top"><h2 id={id}>{title}</h2><button type="button" className="btn line" onClick={close}>Close</button></div>{children}</div>
    </dialog>}
  </>;
}
