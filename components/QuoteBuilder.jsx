'use client';
import { useState } from 'react';
import { mailto, useCopy } from './send';
import { site } from '../lib/site';

// Categories and terms follow the company's commercial rate quotation format.
const roles = ['Security Officer (SO)', 'Security Supervisor', 'Armed Guard / Gunman (with valid licence)', 'Ladies Security Guard', 'Unarmed Security Guard', 'Bouncer / Event Escort', 'Facility / Skilled Manpower (Housekeeping / Helper)'];

export default function QuoteBuilder() {
  const [rows, setRows] = useState(roles.map(() => ({ qty: 0, hrs: '12' })));
  const [org, setOrg] = useState('');
  const [loc, setLoc] = useState('');
  const [copy, copied] = useCopy();
  const total = rows.reduce((a, r) => a + r.qty, 0);
  const set = (i, patch) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const body = `Quotation request\nOrganisation: ${org || '-'}\nSite location: ${loc || '-'}\n\n${rows.map((r, i) => (r.qty ? `${roles[i]}: ${r.qty} person(s), ${r.hrs}-hour duty` : null)).filter(Boolean).join('\n')}\n\nTotal manpower: ${total}`;

  return (
    <div className="quote">
      <div className="quote-table">
        <div className="quote-fields">
          <label>Organisation name<input value={org} onChange={(e) => setOrg(e.target.value)} /></label>
          <label>Site location<input value={loc} onChange={(e) => setLoc(e.target.value)} /></label>
        </div>
        <ul>
          {roles.map((role, i) => (
            <li key={role} className={rows[i].qty ? 'picked' : ''}>
              <span>{role}</span>
              <select aria-label={`Duty hours for ${role}`} value={rows[i].hrs} onChange={(e) => set(i, { hrs: e.target.value })}><option value="8">8 hrs</option><option value="12">12 hrs</option></select>
              <div className="stepper">
                <button type="button" aria-label={`One fewer ${role}`} disabled={!rows[i].qty} onClick={() => set(i, { qty: rows[i].qty - 1 })}>−</button>
                <output aria-label={`Number of ${role}`}>{rows[i].qty}</output>
                <button type="button" aria-label={`One more ${role}`} onClick={() => set(i, { qty: rows[i].qty + 1 })}>+</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <aside>
        <p className="big" aria-live="polite">{total}</p>
        <p>people requested</p>
        {total ? (
          <>
            <a className="btn" href={mailto('Quotation request', body)}>Email this request</a>
            <button type="button" className="btn ghost" onClick={() => copy(`To: ${site.email}\n\n${body}`)}>{copied ? 'Copied' : 'Copy request'}</button>
          </>
        ) : <p className="hint">Add at least one person with the + buttons.</p>}
        <h3>Terms</h3>
        <ul className="terms">
          <li>Rates follow Minimum Wages, EPF, ESIC and Bonus norms as mutually agreed.</li>
          <li>GST at 18% is added as applicable.</li>
          <li>Uniform, cap, belt, shoes, whistle, lathi and torch are provided by us.</li>
          <li>Bills are submitted by the 2nd; payment is due by the 7th by NEFT, RTGS or cheque.</li>
          <li>A quotation is valid for 30 days from issue.</li>
        </ul>
      </aside>
    </div>
  );
}
