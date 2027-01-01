import Link from 'next/link';
import { services } from '../lib/services';
import { site } from '../lib/site';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <Logo />
          <p>{site.tagline} Private security, facility management and skilled manpower from Surat, Gujarat.</p>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul className="two">{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/#about">About us</Link></li>
            <li><Link href="/#leadership">Leadership</Link></li>
            <li><Link href="/#quote">Request a quotation</Link></li>
            <li><a href="#enquiry">Contact</a></li>
          </ul>
        </nav>
        <address>
          <h2>Reach us</h2>
          {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.address}</span>
        </address>
      </div>
      <div className="wrap legal">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <dl>{site.registrations.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </footer>
  );
}
