import Link from 'next/link';
import Site3D from '../components/Site3D';
import Tilt from '../components/Tilt';
import Icon from '../components/Icon';
import QuoteBuilder from '../components/QuoteBuilder';
import Enquiry from '../components/Enquiry';
import { services, process as steps } from '../lib/services';
import { site } from '../lib/site';

// Canonical and social image tags need the real domain, so they are added only when it is set.
export const metadata = process.env.NEXT_PUBLIC_SITE_URL ? { alternates: { canonical: '/' } } : {};

const reasons = [
  ['Trained and verified personnel', 'Rigorous training, background checks and disciplined physical turnout.'],
  ['24/7 monitoring and control', 'A round-the-clock command centre and continuous oversight.'],
  ['Quick Response Team', 'Rapid emergency response, mobile patrol and tactical intervention.'],
  ['Modern security equipment', 'Walkie-talkies, CCTV, metal detectors and patrol gear.'],
];
const promises = [
  ['24 hours', 'Replacement of any person you find unsuitable.'],
  ['One manager', 'A dedicated Relationship Manager, with monthly reviews and quick grievance redressal.'],
  ['No charge', 'Periodic vulnerability assessments and recommendations for your site.'],
];
const sectors = [
  ['Manufacturing, textile mills and GIDC units', 'industrial-warehouse-security'], ['Logistics hubs and warehouses', 'industrial-warehouse-security'],
  ['Banks, ATMs and NBFCs', 'banking-security'], ['IT parks and corporate offices', 'corporate-security'], ['Malls, showrooms and retail', 'corporate-security'],
  ['Apartments, townships and bungalows', 'residential-township-security'], ['Hotels, resorts, clubs and banquets', 'hotel-hospitality-security'],
  ['Hospitals and educational campuses', 'ladies-security-guards'], ['Concerts, exhibitions and conferences', 'bouncers-event-security'],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>Every gate, floor and boundary, accounted for</h1>
            <p>Security guards, facility staff and skilled manpower from Surat, deployed across Gujarat with field supervision around the clock.</p>
            <div className="actions"><a className="btn" href="#enquiry">Request a site visit</a><a className="btn ghost" href="#services">See our services</a></div>
            <ul className="proof"><li>PSARA licensed</li><li>ISO 9001:2015 certified</li><li>24/7 Control Room</li></ul>
          </div>
          <div className="hero-model"><Site3D scene="home" /><p>Drag to turn the site. Orange rings are guard posts; the dashed line is the patrol route.</p></div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="wrap split">
          <div>
            <h2>A security partner built on discipline</h2>
            <p>Surakshagrid Security Pvt. Ltd. is a private security, facility management and skilled manpower company headquartered in Surat, Gujarat. It is registered under the Companies Act, licensed under the Private Security Agencies (Regulation) Act and follows ISO 9001:2015 quality management standards.</p>
            <p>We combine disciplined manpower, modern surveillance practice and proactive field supervision to protect people, property and business continuity for corporate, industrial and residential clients.</p>
            <dl className="vm">
              <div><dt>Our vision</dt><dd>To be recognised as Gujarat’s most trusted and ethically governed security and facility management partner, setting benchmarks in reliability, discipline and client peace of mind.</dd></div>
              <div><dt>Our mission</dt><dd>To deliver zero-compromise protection through well-trained, smartly uniformed personnel, strict statutory compliance and responsive 24/7 operational oversight.</dd></div>
            </dl>
          </div>
          <figure className="photo"><img src="/images/force-wide.webp" alt="Uniformed security guards standing in formation outside an office building" width="843" height="528" loading="lazy" /><figcaption>Reliable, disciplined, equipped</figcaption></figure>
        </div>
      </section>

      <section className="section tint" id="services">
        <div className="wrap">
          <header className="head"><h2>Ten services, one accountable agency</h2><p>Packages are tailored to the scale, threat profile and budget of each establishment.</p></header>
          <ul className="cards">
            {services.map((s) => (
              <li key={s.slug}>
                <Tilt className="card">
                  <Icon name={s.icon} />
                  <h3><Link href={`/services/${s.slug}/`}>{s.full}</Link></h3>
                  <p>{s.card}</p>
                </Tilt>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <header className="head"><h2>Why clients choose Surakshagrid</h2></header>
          <ul className="reasons">{reasons.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
          <ul className="promises">{promises.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <header className="head"><h2>How we work</h2></header>
          <ol className="process line">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split even">
          <div>
            <h2>Training and vetting</h2>
            <p>Before deployment every candidate clears an Aadhaar or ID check, address verification, antecedent check and police verification, followed by structured induction. Instructors include retired defence and paramilitary personnel.</p>
            <h3>Basic and physical drill</h3>
            <ul className="ticks"><li>Turnout, uniform discipline, saluting and posture</li><li>Gate control, visitor and vehicle screening</li><li>Material inward, outward and weighbridge documentation</li><li>Night patrolling and blind-spot vigilance</li></ul>
            <h3>Emergency and soft skills</h3>
            <ul className="ticks"><li>Fire-fighting basics and extinguisher handling</li><li>First-aid response and evacuation drills</li><li>Polite communication, etiquette and conflict de-escalation</li><li>Site-specific SOP familiarisation and refresher drills</li></ul>
          </div>
          <div>
            <h2>Supervision and compliance</h2>
            <p>Field Officers, Area Managers and Night Patrolling Inspectors work in a clear hierarchy, aiming for zero vacant posts and full alertness on every shift.</p>
            <h3>On the ground</h3>
            <ul className="ticks"><li>Unannounced day and night audits of alertness and registers</li><li>A dedicated reliever pool for 100% attendance without double shifts</li><li>Custom post instructions drafted with your management</li></ul>
            <h3>On paper</h3>
            <ul className="ticks"><li>Full adherence to Gujarat PSARA norms</li><li>Timely monthly salaries with statutory EPF and ESIC coverage</li><li>Compliance challans and registers submitted regularly to clients</li></ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split even">
          <div><h2>Sectors we protect</h2><p>Choose yours to see how we staff it.</p></div>
          <ul className="sectors">{sectors.map(([t, slug]) => <li key={t}><Link href={`/services/${slug}/`}>{t}</Link></li>)}</ul>
        </div>
      </section>

      <section className="section tint" id="leadership">
        <div className="wrap">
          <header className="head"><h2>Leadership</h2><p>Over three decades of operational experience, joined with modern training and corporate governance.</p></header>
          <div className="leaders">
            <article>
              <p className="years">32+<small>years in private security</small></p>
              <div><h3>Mr. Bhanu Pratap Singh</h3><p className="role">Managing Director, B.A., LL.B.</p>
              <p>He has held leadership positions from Branch Manager to General Manager at ISS SDB, G.I. Security, Tops Security, Peregrine Security, MSF Security, Balaji Security Services and MSS. His legal background and field command shape the company’s approach to risk assessment, labour compliance, crisis management and client retention.</p></div>
            </article>
            <article>
              <div><h3>Miss Ragini Ombeer Singh</h3><p className="role">Director, M.Sc. (Microbiology), Certified Security and Operations Specialist</p>
              <p>With specialised training in security operations, guard force management and quality assurance, she leads recruitment quality control, training curriculum design, female security deployment and client relationships.</p></div>
            </article>
          </div>
          <p className="team">Behind the board: retired defence and paramilitary instructors, Area Managers, Field Officers, Night Patrolling Supervisors and a dedicated HR and Compliance wing that handles timely wages, EPF and ESIC deposits and shift continuity.</p>
        </div>
      </section>

      <section className="section" id="quote">
        <div className="wrap">
          <header className="head"><h2>Request a quotation</h2><p>Pick the people and duty hours you need. We reply with rates for your site.</p></header>
          <QuoteBuilder />
        </div>
      </section>

      <section className="section dark">
        <div className="wrap split even">
          <figure className="photo"><img src="/images/force-detail.webp" alt="Security personnel in blue shirts and peaked caps carrying radios and metal detectors" width="408" height="509" loading="lazy" /></figure>
          <div>
            <h2>Ready for deployment across Gujarat</h2>
            <p>Security Officers, Supervisors, Armed Gunmen, Ladies Guards and Security Guards, smartly turned out and professionally trained.</p>
            <dl className="regs">{site.registrations.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <a className="btn" href="#enquiry">Talk to us</a>
          </div>
        </div>
      </section>

      <Enquiry />
    </>
  );
}
