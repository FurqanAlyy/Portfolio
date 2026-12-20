'use client';
import { useEffect, useState } from 'react';
import { Sun, Moon, Copy, Check } from 'lucide-react';

export function ThemeSwitch() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
  }, []);
  function toggle() {
    document.documentElement.classList.toggle('dark', !dark);
    setDark(!dark);
    try { localStorage.setItem('theme', dark ? 'light' : 'dark'); } catch { /* Storage can be disabled. */ }
  }
  return <button aria-label="Dark theme" aria-pressed={dark} onClick={toggle}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>;
}

export function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { window.prompt('Copy email address', email); }
  }
  return <button aria-label={copied ? 'Copied' : 'Copy email'} onClick={copy}>{copied ? <Check size={16}/> : <Copy size={16}/>}</button>;
}
