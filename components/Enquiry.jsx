'use client';
import { useState } from 'react';
import { services } from '../lib/services';
import { site } from '../lib/site';
import { mailto, useCopy } from './send';

export default function Enquiry({ service = '', heading = 'Tell us what needs guarding' }) {
  const [text, setText] = useState('');
  const [copy, copied] = useCopy();

  const compose = (form) => {
    const f = new FormData(form);
    return `Name: ${f.get('name')}\nPhone: ${f.get('phone')}\nService: ${f.get('service') || 'Not decided'}\nSite location: ${f.get('location') || '-'}\n\n${f.get('message') || ''}`;
  };
  const submit = (e) => {
    e.preventDefault();
    const body = compose(e.currentTarget);
    setText(body);
    window.location.href = mailto(`Security enquiry: ${new FormData(e.currentTarget).get('service') || 'General'}`, body);
  };

  return (
    <section className="enquiry" id="enquiry">
      <div className="wrap enquiry-grid">
        <div>
          <h2>{heading}</h2>
          <p>Call the Control Room for anything urgent, or send the details and we will come back to you with a plan and quotation.</p>
          <ul className="calls">
            {site.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`}>{p.label}</a></li>)}
            <li><a className="mail" href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
        </div>
        <form onSubmit={submit}>
          <label>Your name<input name="name" required autoComplete="name" /></label>
          <label>Phone number<input name="phone" type="tel" required autoComplete="tel" pattern="[0-9+ \-]{10,15}" title="10 to 15 digits" /></label>
          <label>Service<select name="service" defaultValue={service}><option value="">Not sure yet</option>{services.map((s) => <option key={s.slug}>{s.full}</option>)}</select></label>
          <label>Site location<input name="location" autoComplete="address-level2" /></label>
          <label className="full">What do you need?<textarea name="message" rows="3" /></label>
          <div className="full actions">
            <button className="btn">Open email to send</button>
            <button type="button" className="btn ghost" onClick={(e) => { const f = e.currentTarget.form; if (f.reportValidity()) copy(`To: ${site.email}\n\n${compose(f)}`); }}>{copied ? 'Copied' : 'Copy enquiry'}</button>
          </div>
          <p className="full note" aria-live="polite">{text ? `Your email app should now be open. Press send there to reach us. If nothing opened, use "Copy enquiry" and email ${site.email}.` : 'This opens your own email app with the details filled in. Nothing is sent until you press send.'}</p>
        </form>
      </div>
    </section>
  );
}
