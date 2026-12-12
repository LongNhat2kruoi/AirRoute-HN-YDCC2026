/* <!-- Lucian UX/UI Prompt #416 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#416 --> */
/* <!-- Lucian UX/UI Prompt #002 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#002 --> */
import { useEffect, useRef } from 'react';
import './Lucian.css';

export function PageNav({ items, active, direction, onChange }) {
  const current = items.findIndex(item => item.id === active);
  const thumbStyle = {
    '--tl': direction > 0 ? '.62s' : '.38s',
    '--tr': direction > 0 ? '.38s' : '.62s',
    '--l': 4 + current * 88 + 'px',
    '--r': 4 + (items.length - current - 1) * 88 + 'px',
  };

  function handleKey(event) {
    const n = items.length;
    const keys = { ArrowLeft: (current+n-1)%n, ArrowRight: (current+1)%n, Home: 0, End: n-1 };
    const next = keys[event.key];
    if (!Number.isInteger(next)) return;
    event.preventDefault();
    event.currentTarget.querySelectorAll('button')[next].focus({ preventScroll: true });
    onChange(items[next].id);
  }

  return (
    <nav className="ux u416-tl" aria-label="Điều hướng chính" onKeyDown={handleKey}>
      <span className="u416-th" style={thumbStyle} aria-hidden="true" />
      {items.map(({id,label}) => (
        <button key={id} className="u416-tab" aria-current={active === id ? 'page' : undefined}
          tabIndex={active === id ? 0 : -1} onClick={() => onChange(id)}>{label}</button>
      ))}
    </nav>
  );
}

export function DemoButton({ onClick }) {
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  function follow(event) {
    if (event.pointerType !== 'mouse' || !matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
    const root = event.currentTarget;
    const r = root.querySelector('button').getBoundingClientRect();
    const dx = event.clientX - r.left - r.width/2;
    const dy = event.clientY - r.top - r.height/2;
    const p = Math.max(0, 1 - Math.hypot(dx,dy)/240);
    const move = (x,y) => (dx*x*p).toFixed(1)+'px '+(dy*y*p).toFixed(1)+'px';
    root.style.setProperty('--mag', move(.12,.22));
    root.style.setProperty('--txt', move(.05,.08));
    root.style.setProperty('--orb', move(.1,.14));
  }

  function reset(event) {
    for (const key of ['--mag','--txt','--orb']) event.currentTarget.style.removeProperty(key);
  }

  function activate(event) {
    const root = event.currentTarget.closest('.u002');
    clearTimeout(timer.current);
    root.dataset.state = 'idle';
    void root.offsetWidth;
    root.dataset.state = 'go';
    timer.current = setTimeout(() => { root.dataset.state = 'idle'; },
      matchMedia('(prefers-reduced-motion:reduce)').matches ? 900 : 1900);
    onClick();
  }

  return (
    <div className="ux u002" onPointerMove={follow} onPointerLeave={reset} onPointerCancel={reset}>
      <span className="u002-glow" aria-hidden="true" />
      <div className="u002-mag">
        <button className="u002-btn" type="button" onClick={activate}>
          <span className="u002-fill" aria-hidden="true" />
          <span className="u002-txt"><span>Thử chọn lộ trình</span><span aria-hidden="true">Mở bản đồ</span></span>
          <span className="u002-orb" aria-hidden="true">
            {[0,1].map(i => <svg key={i} viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" /></svg>)}
          </span>
        </button>
      </div>
    </div>
  );
}
