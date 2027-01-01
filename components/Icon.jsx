const paths = {
  guard: 'M7 8h10M8 8l1-4h6l1 4M9 8a3 3 0 0 0 6 0M4 21c0-5 3.5-7 8-7s8 2 8 7M12 14v7',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM12 8v4M12 12l3 2M12 12l-3 2',
  tower: 'M4 21V4h10v17M14 9h6v12M2 21h20M7 8h1M10 8h1M7 12h1M10 12h1M7 16h1M10 16h1M17 13h.5M17 17h.5',
  vault: 'M3 4h18v15H3zM6 19v2M18 19v2M12 8.500a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 6v2.500M12 14.500V17M6.500 11.500H9M15 11.500h2.500',
  factory: 'M3 21V10l6 4v-4l6 4V4h4l2 17zM2 21h20M7 17h2M12 17h2',
  home: 'M3 11l9-7 9 7M5 10v11h14V10M10 21v-6h4v6',
  bell: 'M4 18h16M5 18a7 7 0 0 1 14 0M12 11V8M10 8h4M2 21h20',
  lady: 'M12 3a4 4 0 0 1 4 4v3l1.500 2h-11L8 10V7a4 4 0 0 1 4-4zM4 21c0-4 3.500-6 8-6s8 2 8 6',
  crowd: 'M12 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM5 8a2 2 0 1 0 0 4M19 8a2 2 0 1 1 0 4M7 20c0-4 2-6 5-6s5 2 5 6M2 19c0-3 1-4 3-4M22 19c0-3-1-4-3-4',
  tools: 'M14 4a5 5 0 0 0-5 6l-6 7 3 3 7-6a5 5 0 0 0 6-6l-3 3-3-1-1-3z',
};
export default function Icon({ name, size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
