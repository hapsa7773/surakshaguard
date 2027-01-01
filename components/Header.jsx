'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { services } from '../lib/services';
import { site } from '../lib/site';
import Logo from './Logo';

export default function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const ref = useRef(null);
  const onService = path.startsWith('/services/');
  const isHome = path === '/';

  useEffect(() => { setMenu(false); setDrop(false); }, [path]);
  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape') { setMenu(false); setDrop(false); } };
    const out = (e) => { if (!ref.current?.contains(e.target)) setDrop(false); };
    document.addEventListener('keydown', key);
    document.addEventListener('click', out);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('click', out); };
  }, []);
  useEffect(() => { document.body.style.overflow = menu ? 'hidden' : ''; }, [menu]);

  const close = () => { setMenu(false); setDrop(false); };

  return (
    <header className="header">
      <div className="wrap header-row">
        <Logo onClick={close} />
        <button className="burger" aria-expanded={menu} aria-controls="nav" onClick={() => setMenu(!menu)}>
          <span className="sr">{menu ? 'Close menu' : 'Open menu'}</span><i /><i /><i />
        </button>
        <nav id="nav" className={menu ? 'nav open' : 'nav'} aria-label="Main">
          <Link href="/" className={isHome ? 'on' : ''} aria-current={isHome ? 'page' : undefined} onClick={close}>Home</Link>
          <div className="drop" ref={ref}>
            <button className={onService ? 'on' : ''} aria-expanded={drop} aria-controls="svc" onClick={() => setDrop(!drop)}>Services <b aria-hidden="true" /></button>
            <ul id="svc" className={drop ? 'panel open' : 'panel'}>
              {services.map((s) => {
                const on = path === `/services/${s.slug}/`;
                return <li key={s.slug}><Link href={`/services/${s.slug}/`} className={on ? 'on' : ''} aria-current={on ? 'page' : undefined} onClick={close}>{s.name}</Link></li>;
              })}
            </ul>
          </div>
          <Link href="/#about" onClick={close}>About</Link>
          <Link href="/#quote" onClick={close}>Get a quote</Link>
          <a className="btn small" href="#enquiry" onClick={close}>Contact us</a>
          <a className="nav-phone" href={`tel:${site.phones[0].tel}`}>Call {site.phones[0].label}</a>
        </nav>
      </div>
    </header>
  );
}
