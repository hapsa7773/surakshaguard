import Link from 'next/link';
import Enquiry from '../components/Enquiry';
export default function NotFound() {
  return (
    <>
      <section className="wrap section"><h1>This page does not exist</h1><p>The address may be mistyped or the page has moved.</p><Link className="btn" href="/">Go to the homepage</Link></section>
      <Enquiry />
    </>
  );
}
