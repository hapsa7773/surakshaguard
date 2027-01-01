'use client';
import { useEffect, useRef, useState } from 'react';
import { scenes } from './scenes';

/** Scale model of a guarded site. Three.js is loaded only when the model is near the screen. */
export default function Site3D({ scene = 'home', active = -1, night = false, label }) {
  const host = useRef(null);
  const api = useRef(null);
  const latest = useRef({ active, night });
  const [state, setState] = useState('loading');

  useEffect(() => {
    latest.current = { active, night };
    api.current?.update(latest.current);
  }, [active, night]);

  useEffect(() => {
    const el = host.current;
    let disposed = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || api.current || disposed) return;
      io.disconnect();
      Promise.all([import('three'), import('./buildSite')])
        .then(([THREE, m]) => {
          if (disposed) return;
          api.current = m.buildSite(THREE, el, scenes[scene]);
          api.current.update(latest.current);
          setState('ready');
        })
        .catch(() => setState('failed'));
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => { disposed = true; io.disconnect(); api.current?.dispose(); api.current = null; };
  }, [scene]);

  return (
    <div className={`model ${state}`} ref={host} role="img" aria-label={label || 'Illustrative 3D model of a guarded site with guard posts and a patrol route'}>
      {state === 'loading' && <span className="model-note">Loading site model</span>}
      {state === 'failed' && <span className="model-note">The 3D view is not available on this device.</span>}
    </div>
  );
}
