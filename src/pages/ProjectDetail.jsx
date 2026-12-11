import { Github } from '../components/BrandIcons';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { projects, asset } from '../data';
import { Reveal, Tags } from '../components/UI';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  if (!project) return <section className="container standalone"><h1>Project not found.</h1><p>Explore the projects on my portfolio instead.</p><Link to="/#projects" className="button primary">Browse projects</Link></section>;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <article className="case-study container">
    <Link className="back-link" to="/#projects"><ArrowLeft size={17} />All projects</Link>
    <Reveal><p className="eyebrow">{project.label} · {project.year}</p><h1>{project.title}</h1><p className="case-intro">{project.description}</p><div className="case-meta"><span className="status-label">{project.status}</span>{project.repo && <a className="button secondary" href={project.repo} target="_blank" rel="noreferrer"><Github size={18} />View source code</a>}</div><Tags items={project.stack} /></Reveal>
    <figure className="case-screenshot"><img src={asset(project.image)} alt={project.imageAlt} width="1200" height="675" /><figcaption>Original project interface · {project.title}</figcaption></figure>
    <div className="case-columns"><Reveal><p className="eyebrow">THE PROBLEM</p><h2>Why this project?</h2><p>{project.problem}</p></Reveal><Reveal delay={0.08}><p className="eyebrow">THE OBJECTIVE</p><h2>What it sets out to do.</h2><p>{project.objective}</p></Reveal></div>
    <Reveal className="architecture-section"><p className="eyebrow">SYSTEM OVERVIEW</p><h2>How the pieces connect.</h2><ol className="architecture">{project.architecture.map(step => <li key={step}><span />{step}</li>)}</ol></Reveal>
    <div className="case-columns"><Reveal><p className="eyebrow">FUNCTIONALITY</p><h2>Core features.</h2><ul className="feature-list">{project.features.map(item => <li key={item}><CheckCircle2 size={19} /><span>{item}</span></li>)}</ul></Reveal><Reveal delay={0.08}><p className="eyebrow">MY CONTRIBUTIONS</p><h2>Testing with intention.</h2><ul className="feature-list">{project.contributions.map(item => <li key={item}><CheckCircle2 size={19} /><span>{item}</span></li>)}</ul></Reveal></div>
    <Reveal className="case-note"><p className="eyebrow">IMPLEMENTATION CONSIDERATIONS</p><h2>The details that matter.</h2><p>{project.challenges}</p></Reveal>
    <Reveal className="case-outcome"><p className="eyebrow">PROJECT OUTCOME</p><h2>What came out of it.</h2><p>{project.outcome}</p><Link to="/resume" className="text-link">Project background in my resume <ArrowUpRight size={17} /></Link></Reveal>
    <div className="next-project"><span className="eyebrow">EXPLORE ANOTHER PROJECT</span><Link to={`/projects/${next.slug}`}>{next.title}<ArrowUpRight size={26} /></Link></div>
  </article>;
}
