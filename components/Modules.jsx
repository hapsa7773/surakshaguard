'use client';
import { useState } from 'react';
import Site3D from './Site3D';

function Tabs({ items }) {
  const [i, set] = useState(0);
  const [, lead, list] = items[i];
  return (
    <div className="tabs">
      <div className="tablist" role="group" aria-label="Choose one">
        {items.map(([n], j) => <button key={n} aria-pressed={i === j} onClick={() => set(j)}>{n}</button>)}
      </div>
      <div className="tabpane" key={i}><p className="lead">{lead}</p><ul className="ticks">{list.map((t) => <li key={t}>{t}</li>)}</ul></div>
    </div>
  );
}
function Journey({ items }) {
  const [i, set] = useState(0);
  return (
    <div className="journey">
      <ol style={{ '--at': i / (items.length - 1) }}>
        {items.map(([n], j) => <li key={n} className={j <= i ? 'done' : ''}><button aria-pressed={i === j} onClick={() => set(j)}><i>{j + 1}</i>{n}</button></li>)}
      </ol>
      <p className="lead" aria-live="polite">{items[i][1]}</p>
    </div>
  );
}
function Checklist({ items }) {
  const [n, set] = useState(1);
  return (
    <div className="checklist">
      <ul>{items.map(([t, d], i) => <li key={t} className={i < n ? 'done' : ''}><button onClick={() => set(i + 1)} aria-pressed={i < n}><strong>{t}</strong><span>{d}</span></button></li>)}</ul>
      <p aria-live="polite">{n === items.length ? 'All checks cleared. Ready for deployment.' : `${n} of ${items.length} checks shown. Select a step to move ahead.`}</p>
    </div>
  );
}
function Roles({ items }) {
  const [i, set] = useState(0);
  return (
    <div className="roles">
      <div role="group" aria-label="Choose one">{items.map(([n], j) => <button key={n} aria-pressed={i === j} onClick={() => set(j)}>{n}</button>)}</div>
      <div className="role-view" key={i}><h3>{items[i][0]}</h3><p>{items[i][1]}</p><a href="#enquiry">Enquire about this</a></div>
    </div>
  );
}
function DayNight({ items, scene }) {
  const [i, set] = useState(0);
  return (
    <div className={`daynight ${i ? 'night' : ''}`}>
      <div className="deploy-model"><Site3D scene={scene} night={i === 1} label={`Township model shown during the ${items[i][0].toLowerCase()} shift`} /></div>
      <div>
        <div className="tablist" role="group" aria-label="Shift">{items.map(([n], j) => <button key={n} aria-pressed={i === j} onClick={() => set(j)}>{n} shift</button>)}</div>
        <ul className="ticks">{items[i][1].map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </div>
  );
}
const kinds = { tabs: Tabs, journey: Journey, checklist: Checklist, roles: Roles, daynight: DayNight };

export default function Module({ module, scene }) {
  const C = kinds[module.type];
  return <C items={module.items} scene={scene} />;
}
