import Link from 'next/link';
import { notFound } from 'next/navigation';
import Site3D from '../../../components/Site3D';
import Deployment from '../../../components/Deployment';
import Module from '../../../components/Modules';
import Enquiry from '../../../components/Enquiry';
import Icon from '../../../components/Icon';
import { services, getService, process as steps } from '../../../lib/services';

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }) {
  const s = getService((await params).slug);
  const url = `/services/${s.slug}/`;
  const hasDomain = Boolean(process.env.NEXT_PUBLIC_SITE_URL);
  return {
    title: s.full, description: s.meta,
    openGraph: { title: `${s.full} | Surakshagrid Security`, description: s.meta, ...(hasDomain && { url, images: ['/images/og.jpg'] }) },
    ...(hasDomain && { alternates: { canonical: url } }),
  };
}

function Hero({ s }) {
  const h = s.layout.hero;
  // Pages with a day/night module already show the model there; their hero uses the photo.
  const visual = s.layout.nightToggle
    ? <figure className="photo"><img src="/images/force-wide.webp" alt="Uniformed security guards lined up outside a building" width="843" height="528" fetchPriority="high" /></figure>
    : <div className="hero-model"><Site3D scene={s.scene} /></div>;
  return (
    <section className={`svc-hero hero-${h}`}>
      <div className="wrap svc-hero-grid">
        <div className="hero-copy">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/#services">Services</Link></nav>
          <h1>{s.title}</h1>
          <p>{s.lede}</p>
          <div className="actions"><a className="btn" href="#enquiry">Enquire about this service</a><Link className="btn ghost" href="/#quote">Build a quotation</Link></div>
        </div>
        {visual}
      </div>
    </section>
  );
}

const blocks = {
  intro: (s) => (
    <div className="wrap intro">
      <h2><Icon name={s.icon} size={44} />{s.full}</h2>
      <div>{s.intro.map((p) => <p key={p}>{p}</p>)}</div>
    </div>
  ),
  module: (s) => <div className="wrap"><header className="head"><h2>{s.module.title}</h2></header><Module module={s.module} scene={s.scene} /></div>,
  deploy: (s) => <div className="wrap"><header className="head"><h2>A sample post plan</h2><p>Select a post to find it on the model. This is an illustration; your plan is drawn up for your own site.</p></header><Deployment scene={s.scene} posts={s.posts} /></div>,
  features: (s) => <div className="wrap"><header className="head"><h2>What you get</h2></header><ul className={`features ${s.layout.features}`}>{s.features.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul></div>,
  problems: (s) => (
    <div className="wrap"><header className="head"><h2>Problems this solves</h2></header>
      <ul className={`problems ${s.layout.problems}`}>{s.problems.map(([p, a]) => <li key={p}><h3>{p}</h3><p>{a}</p></li>)}</ul></div>
  ),
  process: (s) => <div className="wrap"><header className="head"><h2>Our approach, step by step</h2></header><ol className={`process ${s.layout.process}`}>{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></div>,
  why: (s) => (
    <div className="wrap split even">
      <h2>Why Surakshagrid for {s.name.toLowerCase().replace('ladies', 'lady')}</h2>
      <ul className="ticks large">{s.why.map((w) => <li key={w}>{w}</li>)}</ul>
    </div>
  ),
  faq: (s) => (
    <div className="wrap faq"><h2>Questions clients ask</h2>
      <div>{s.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div>
  ),
};

export default async function ServicePage({ params }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const i = services.indexOf(s);
  const related = [1, 2, 3].map((n) => services[(i + n) % services.length]);
  let tint = false;
  return (
    <article className={`svc svc-${s.slug}`}>
      <Hero s={s} />
      {s.layout.order.map((key) => {
        const tone = key === 'why' ? 'dark' : (tint = !tint) ? '' : 'tint';
        return <section key={key} className={`section ${tone}`}>{blocks[key](s)}</section>;
      })}
      <nav className="related wrap" aria-label="Other services">
        <h2>Other services</h2>
        <ul>{related.map((r) => <li key={r.slug}><Link href={`/services/${r.slug}/`}><Icon name={r.icon} /><span>{r.full}</span></Link></li>)}</ul>
      </nav>
      <Enquiry service={s.full} heading={`Enquire about ${s.full.toLowerCase()}`} />
    </article>
  );
}
