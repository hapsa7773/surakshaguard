'use client';
import { useState } from 'react';
import Site3D from './Site3D';

/** The model beside its list of guard posts; choosing a post lights it up in the model. */
export default function Deployment({ scene, posts }) {
  const [active, setActive] = useState(0);
  return (
    <div className="deploy">
      <div className="deploy-model"><Site3D scene={scene} active={active} label={`Illustrative site model. Highlighted post: ${posts[active][0]}`} /></div>
      <ul>
        {posts.map(([name, text], i) => (
          <li key={name}><button aria-pressed={i === active} onClick={() => setActive(i)}><strong>{name}</strong><span>{text}</span></button></li>
        ))}
      </ul>
    </div>
  );
}
