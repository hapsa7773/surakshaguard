'use client';
import { useState } from 'react';
import { site } from '../lib/site';

export const mailto = (subject, body) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export function useCopy() {
  const [copied, set] = useState(false);
  const copy = async (t) => {
    try { await navigator.clipboard.writeText(t); set(true); setTimeout(() => set(false), 2500); }
    catch { window.prompt('Copy this text:', t); }
  };
  return [copy, copied];
}
