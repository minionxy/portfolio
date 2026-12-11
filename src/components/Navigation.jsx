import { Github } from './BrandIcons';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { profile } from '../data';

const links = [['home', 'Home'], ['about', 'About'], ['projects', 'Work'], ['skills', 'Skills'], ['journey', 'Journey'], ['contact', 'Contact']];

export default function Navigation() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => { setOpen(false); }, [location]);
  useEffect(() => {
    if (location.pathname !== '/') return;
    function update() {
      const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean);
      const current = sections.filter(section => section.getBoundingClientRect().top <= 180).at(-1);
      setActive(current?.id || 'home');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [location.pathname]);
  useEffect(() => {
    function close(event) {
      if (event.key === 'Escape') { setOpen(false); document.querySelector('.menu-toggle')?.focus(); }
    }
    if (open) window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return <header className="site-header">
    <nav className="navigation container" aria-label="Main navigation">
      <Link to="/#home" className="brand" aria-label="Gautham Krishna home">gk<span>.</span></Link>
      <div id="navigation-links" className={`nav-links ${open ? 'is-open' : ''}`}>
        {links.map(([id, label]) => <Link key={id} to={`/#${id}`} className={location.pathname === '/' && active === id ? 'active' : ''} aria-current={location.pathname === '/' && active === id ? 'location' : undefined}>{label}</Link>)}
      </div>
      <div className="nav-actions"><a className="nav-github" href={profile.github} aria-label="GitHub profile" target="_blank" rel="noreferrer"><Github size={20} /></a><Link className="button primary nav-contact" to="/#contact">Let’s talk</Link><button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="navigation-links" aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button></div>
    </nav>
  </header>;
}
