import { Github, Linkedin } from './components/BrandIcons';
import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Mail } from 'lucide-react';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import Resume from './pages/Resume';
import { profile, projects } from './data';

function PageEffects() {
  const location = useLocation();
  const reduced = useReducedMotion();
  useEffect(() => {
    const project = projects.find(item => location.pathname === `/projects/${item.slug}`);
    document.title = project ? `${project.title} | Gautham Krishna R.` : location.pathname === '/resume' ? 'Resume | Gautham Krishna R.' : 'Gautham Krishna R. | Python, AI & Full-Stack Developer';
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname, location.hash, location.key, reduced]);
  return null;
}

export default function App() {
  const location = useLocation();
  const reduced = useReducedMotion();
  return <>
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content').focus(); }}>Skip to content</a>
    <Navigation />
    <main id="main-content" tabIndex={-1}>
      <AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.15 }}><PageEffects /><Routes location={location}><Route path="/" element={<Home />} /><Route path="/projects/:slug" element={<ProjectDetail />} /><Route path="/resume" element={<Resume />} /><Route path="*" element={<section className="container standalone"><h1>This page isn’t here.</h1><Link className="button primary" to="/">Back to the portfolio</Link></section>} /></Routes></motion.div></AnimatePresence>
    </main>
    <footer className="footer"><div className="container footer-content"><div><Link to="/#home" className="brand" aria-label="Back to home">gk<span>.</span></Link><p>Thoughtful code. Meaningful possibilities.</p></div><p>© {new Date().getFullYear()} Gautham Krishna R.</p><div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a></div></div></footer>
  </>;
}
