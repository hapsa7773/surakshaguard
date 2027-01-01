'use client';
/** Card depth that follows the pointer. Mouse only, and off when reduced motion is set. */
export default function Tilt({ children, className }) {
  const move = (e) => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(700px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`;
  };
  return <div className={className} onPointerMove={move} onPointerLeave={(e) => (e.currentTarget.style.transform = '')}>{children}</div>;
}
