import { Github } from '../components/BrandIcons';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { projects, asset } from '../data';
import { Reveal, Tags } from '../components/UI';

function DetailList({ items }) {
  return <ul className="feature-list">{items.map(item => <li key={item}><CheckCircle2 size={19} aria-hidden="true" /><span>{item}</span></li>)}</ul>;
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  if (!project) return <section className="container standalone"><h1>Project not found.</h1><p>Explore the projects on my portfolio instead.</p><Link to="/#projects" className="button primary">Browse projects</Link></section>;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <article className="case-study container">
    <Link className="back-link" to="/#projects"><ArrowLeft size={17} />All projects</Link>
    <Reveal><p className="eyebrow">{project.label} · {project.year}</p><h1>{project.title}</h1><p className="case-intro">{project.description}</p><div className="case-meta"><span className="status-label">{project.status}</span>{project.repo && <a className="button secondary" href={project.repo} target="_blank" rel="noreferrer"><Github size={18} />View source code</a>}</div><Tags items={project.stack} /></Reveal>
    <dl className="case-facts"><div><dt>Project context</dt><dd>{project.context}</dd></div><div><dt>Designed for</dt><dd>{project.audience}</dd></div></dl>
    <Reveal as="figure" className="case-screenshot" variant="project"><img src={asset(project.image)} alt={project.imageAlt} width="1200" height="675" /><figcaption>Original project interface · {project.title}</figcaption></Reveal>
    <div className="case-columns"><Reveal><p className="eyebrow">THE PROBLEM</p><h2>Why this project?</h2><p>{project.problem}</p></Reveal><Reveal delay={0.08}><p className="eyebrow">THE OBJECTIVE</p><h2>What it sets out to do.</h2><p>{project.objective}</p></Reveal></div>
    <Reveal className="architecture-section" variant="feature"><p className="eyebrow">SYSTEM OVERVIEW</p><h2>How the pieces connect.</h2><ol className="architecture">{project.architecture.map(step => <li key={step}><span />{step}</li>)}</ol></Reveal>
    <section className="case-section" aria-labelledby="modules-title">
      <Reveal><p className="eyebrow">FUNCTIONALITY</p><h2 id="modules-title">Inside the project.</h2></Reveal>
      <div className="case-module-grid">{project.modules.map((module, index) => <Reveal as="section" className="case-module" variant="feature" delay={(index % 2) * 0.12} key={module.title}>
        <span className="case-module-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{module.title}</h3><p>{module.description}</p>
      </Reveal>)}</div>
    </section>
    <div className="case-columns"><Reveal><p className="eyebrow">IMPLEMENTATION & DATA</p><h2>{project.dataTitle}</h2><p>{project.dataDescription}</p><DetailList items={project.dataPoints} /></Reveal><Reveal delay={0.08}><p className="eyebrow">MY CONTRIBUTIONS</p><h2>Testing with intention.</h2><DetailList items={project.contributions} /></Reveal></div>
    <Reveal className="case-note"><p className="eyebrow">IMPLEMENTATION CONSIDERATIONS</p><h2>The details that matter.</h2><p>{project.challenges}</p></Reveal>
    <section className="case-section case-results" aria-labelledby="results-title">
      <Reveal><p className="eyebrow">VALIDATION</p><h2 id="results-title">Testing and reported results.</h2></Reveal>
      {project.results.length > 0 && <dl className="case-metrics">{project.results.map((result, index) => <Reveal className="case-metric" variant="achievement" delay={index * 0.12} key={result.label}><dt>{result.label}</dt><dd>{result.value}</dd></Reveal>)}</dl>}
      <Reveal><p className="case-results-note">{project.resultsNote}</p></Reveal>
      <div className="case-columns"><Reveal><h3>Validation coverage</h3><DetailList items={project.testing} /></Reveal><Reveal delay={0.08}><h3>Scope and limitations</h3><p>{project.limitations}</p></Reveal></div>
    </section>
    <Reveal className="case-outcome"><p className="eyebrow">PROJECT OUTCOME</p><h2>What came out of it.</h2><p>{project.outcome}</p><Link to="/resume" className="text-link">Project background in my resume <ArrowUpRight size={17} /></Link></Reveal>
    <Reveal className="case-note"><p className="eyebrow">FUTURE WORK</p><h2>Where it can go next.</h2><DetailList items={project.future} /></Reveal>
    <aside className="case-source" aria-label="Project report source"><strong>Based on the project report</strong><p>{project.source.title}</p><p>{project.source.reference}</p></aside>
    <div className="next-project"><span className="eyebrow">EXPLORE ANOTHER PROJECT</span><Link to={`/projects/${next.slug}`}>{next.title}<ArrowUpRight size={26} /></Link></div>
  </article>;
}
