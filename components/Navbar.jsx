'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ChevronDown } from 'lucide-react';
import { ThemeSwitch } from './Preferences';

const primarySections = [
  ['about', 'About'], ['experience', 'Experience'], ['projects', 'Projects'],
  ['skills', 'Skills'],
];

const moreSections = [
  ['education', 'Education & Certificates'], ['communities', 'Communities'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const header = useRef(null);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section[id], main > footer[id]'));
    let frame = 0;
    function update() {
      frame = 0;
      const marker = header.current.offsetHeight + 32;
      const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollRange > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 0;
      const atEnd = scrollRange > 0 && window.scrollY >= scrollRange - 2;
      const current = atEnd ? sections.at(-1) : sections.findLast(section => section.getBoundingClientRect().top <= marker);
      header.current.style.setProperty('--reading-progress', String(progress));
      setActive(current?.id ?? '');
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(document.querySelector('main'));
    window.addEventListener('resize', schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  const current = id => active === id ? 'location' : undefined;
  const trigger = useRef(null);
  const close = () => setOpen(false);

  return (
    <header ref={header} className="site-header">
      <a className="wordmark" href="#top">furqan ali<span>.</span></a>
      <nav aria-label="Main navigation">
        {primarySections.map(([id, label]) => (
          <a aria-current={current(id)} key={id} className="primary-nav-link" href={'#' + id}>{label}</a>
        ))}
        <div className="nav-disclosure"
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
          onKeyDown={event => {
            if (event.key === 'Escape' && open) { close(); trigger.current.focus(); }
          }}>
          <button ref={trigger} data-section-active={moreSections.some(([id]) => id === active)} className="section-trigger" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="section-links" onClick={() => setOpen(!open)}>
            <span className="desktop-label">More</span><ChevronDown className="desktop-chevron" size={14}/>
            <span className="hamburger" aria-hidden="true"><i/><i/><i/></span>
          </button>
          <div id="section-links" className="nav-panel" hidden={!open}>
            {primarySections.map(([id, label]) => (
              <a aria-current={current(id)} key={id} className="mobile-link" href={'#' + id} onClick={close}>{label}</a>
            ))}
            {moreSections.map(([id, label]) => (
              <a aria-current={current(id)} key={id}
                href={'#' + id} onClick={close}>{label}</a>
            ))}
            <div className="mobile-menu-actions">
              <ThemeSwitch/>
              <a className="contact-button" aria-current={current('contact')} href="#contact" onClick={close}>
                Contact Me <span aria-hidden="true"><ArrowDownRight size={16}/></span>
              </a>
            </div>
          </div>
        </div>
      </nav>
      <div className="header-actions">
        <ThemeSwitch/>
        <a className="contact-button" aria-current={current('contact')} href="#contact">
          Contact Me <span aria-hidden="true"><ArrowDownRight size={16}/></span>
        </a>
      </div>
    </header>
  );
}
