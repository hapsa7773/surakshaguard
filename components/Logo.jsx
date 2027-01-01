import Link from 'next/link';
export default function Logo({ onClick }) {
  return (
    <Link href="/" className="logo" onClick={onClick} aria-label="Surakshagrid Security, home">
      <img src="/images/logo-mark.png" alt="" width="36" height="40" />
      <span><strong>Surakshagrid</strong><small>Security Pvt. Ltd.</small></span>
    </Link>
  );
}
