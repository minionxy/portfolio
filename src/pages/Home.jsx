import { Github, Linkedin } from '../components/BrandIcons';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Download, FileText, MapPin, BrainCircuit, Code2, Cpu, ChartNoAxesCombined, GraduationCap, Award, Trophy, CodeXml } from 'lucide-react';
import pythonIcon from 'devicon/icons/python/python-original.svg';
import reactIcon from 'devicon/icons/react/react-original.svg';
import flaskIcon from 'devicon/icons/flask/flask-original.svg';
import tensorflowIcon from 'devicon/icons/tensorflow/tensorflow-original.svg';
import mysqlIcon from 'devicon/icons/mysql/mysql-original.svg';
import numpyIcon from 'devicon/icons/numpy/numpy-original.svg';
import arduinoIcon from 'devicon/icons/arduino/arduino-original.svg';
import opencvIcon from 'devicon/icons/opencv/opencv-original.svg';
import gitIcon from 'devicon/icons/git/git-original.svg';
import githubIcon from 'devicon/icons/github/github-original.svg';
import javascriptIcon from 'devicon/icons/javascript/javascript-original.svg';
import { profile, projects, skills, education, certifications, achievements, asset } from '../data';
import { Reveal, SectionHeading, Tags } from '../components/UI';
import GitHubActivity from '../components/GitHubActivity';
import Contact from '../components/Contact';

const icons = { python: pythonIcon, react: reactIcon, flask: flaskIcon, tensorflow: tensorflowIcon, mysql: mysqlIcon, numpy: numpyIcon, arduino: arduinoIcon, opencv: opencvIcon, git: gitIcon, github: githubIcon, javascript: javascriptIcon };
const interests = [
  { Icon: BrainCircuit, title: 'Artificial intelligence', text: 'Finding useful patterns in images, signals, and data.', color: 'indigo' },
  { Icon: Code2, title: 'Software development', text: 'Connecting thoughtful interfaces with reliable back ends.', color: 'teal' },
  { Icon: Cpu, title: 'IoT & connected systems', text: 'Bringing sensors, software, and real-time data together.', color: 'teal' },
  { Icon: ChartNoAxesCombined, title: 'Data & problem-solving', text: 'Breaking complex problems into practical next steps.', color: 'indigo' },
];

function Hero() {
  const reduced = useReducedMotion();
  return <section id="home" className="hero section" aria-labelledby="hero-title">
    <div className="container">
      <div className="hero-grid">
        <div className="hero-copy">
          <Reveal><span className="availability"><span />Open to opportunities</span></Reveal>
          <Reveal delay={0.08}><p className="eyebrow hero-eyebrow">HELLO, I’M GAUTHAM KRISHNA R.</p></Reveal>
          <h1 id="hero-title">{['Building intelligent', 'digital experiences.'].map((line, i) => <motion.span key={line} className={i ? 'accent' : ''} initial={{ opacity: 0, y: reduced ? 0 : 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: reduced ? 0 : 0.12 + i * 0.13 }}>{line}</motion.span>)}</h1>
          <Reveal delay={0.22}><p className="hero-role">Python Developer <span>·</span> AI & ML Enthusiast <span>·</span> Full-Stack Developer</p><p className="hero-description">I bring code, data, and curiosity together to build thoughtful software for real-world problems.</p></Reveal>
          <Reveal delay={0.3} className="hero-buttons"><Link to="/#projects" className="button primary">Explore my work <ArrowUpRight size={18} /></Link><a className="button secondary" href={asset(profile.resume)} download><Download size={17} />Download resume</a></Reveal>
          <Reveal delay={0.36} className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} />GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} />LinkedIn</a><Link to="/resume"><FileText size={17} />Preview resume</Link></Reveal>
        </div>
        <Reveal delay={0.2} variant="portrait" className="portrait-area">
          <div className="portrait-outline" aria-hidden="true" />
          <figure className="portrait-card"><img src={asset('media/portrait.webp')} alt="Gautham Krishna R." width="900" height="1200" fetchPriority="high" /><figcaption><div><strong>Gautham Krishna R.</strong><span><MapPin size={14} />Kerala, India</span></div><span className="portrait-mark"><CodeXml size={23} /></span></figcaption></figure>
          <span className="portrait-note"><span className="status-dot" />Curious by nature. Developer by choice.</span>
        </Reveal>
      </div>
      <Reveal className="hero-bottom" delay={0.4}><span className="mono">A LITTLE ABOUT MY WORLD</span><div><strong>MCA</strong><span>Computer applications</span></div><div><strong>AI & ML</strong><span>My area of interest</span></div><div><strong>Python</strong><span>My go-to language</span></div></Reveal>
    </div>
  </section>;
}

function About() {
  return <section id="about" className="section about-section" aria-labelledby="about-title"><div className="container about-grid">
    <Reveal className="about-copy"><p className="eyebrow">THE PERSON BEHIND THE CODE</p><h2 id="about-title">Curiosity is where<br />it all starts.</h2><p className="about-lead">I’m Gautham, an MCA graduate who enjoys turning complex ideas into software people can use.</p><p>My journey at FISAT, Angamaly brought together software development, artificial intelligence, and hands-on problem-solving. From analyzing microscopic images to connecting smart sensors, I enjoy working where different disciplines meet.</p><p>I care about the details: clear interfaces, dependable data, and testing that helps make an application better.</p><Link className="text-link" to="/resume">More about my background <ArrowUpRight size={17} /></Link></Reveal>
    <div className="interest-grid">{interests.map(({ Icon, title, text, color }, i) => <Reveal key={title} variant="feature" delay={i * 0.12} className={`interest-card ${color}`}><span className="interest-icon"><Icon size={23} /></span><h3>{title}</h3><p>{text}</p></Reveal>)}</div>
  </div></section>;
}

function Projects() {
  const [filter, setFilter] = useState('All projects');
  const shown = projects.filter(project => filter === 'All projects' || project.category === filter);
  return <section id="projects" className="section projects-section" aria-labelledby="projects-title"><div className="container">
    <div className="section-heading horizontal"><SectionHeading eyebrow="SELECTED WORK" title="Ideas, brought to life." description="A few projects at the intersection of software, intelligence, and everyday problems." id="projects-title" /><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={17} /></a></div>
    <div className="project-filters" role="group" aria-label="Filter projects">{['All projects', 'AI & ML', 'Web development'].map(category => <button key={category} className={filter === category ? 'selected' : ''} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}<span>{category === 'All projects' ? projects.length : projects.filter(project => project.category === category).length}</span></button>)}</div>
    <p className="sr-only" role="status">Showing {shown.length} {filter === 'All projects' ? 'projects' : `${filter} projects`}</p>
    <div className="project-grid">{shown.map((project, i) => <Reveal key={project.slug} variant="project" delay={(i % 2) * 0.14}><article className={`project-card project-${project.slug}`}>
      <Link to={`/projects/${project.slug}`} className="project-image-link" tabIndex={-1} aria-hidden="true"><div className="project-image-stage"><img src={asset(project.image)} alt="" loading="lazy" width="1200" height="675" /></div></Link>
      <div className="project-content"><p className="project-label">{project.label}<span>{project.year}</span></p><h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3><p>{project.description}</p><Tags items={project.stack.slice(0, 5)} /><div className="project-links"><Link className="text-link" to={`/projects/${project.slug}`}>View case study <ArrowUpRight size={17} /></Link>{project.repo && <a className="project-source" href={project.repo} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source on GitHub`}><Github size={19} /></a>}</div></div>
    </article></Reveal>)}</div>
  </div></section>;
}

function Skills() {
  return <section id="skills" className="section skills-section" aria-labelledby="skills-title"><div className="container"><SectionHeading eyebrow="TECHNICAL EXPERTISE" title="My technical toolkit." description="The languages, tools, and concepts I bring to the workbench." id="skills-title" /><div className="skills-grid">{skills.map((skill, i) => <Reveal key={skill.title} variant="skill" delay={(i % 3) * 0.12} className="skill-card"><div className="skill-heading"><img src={icons[skill.icon]} alt="" width={28} height={28} loading="lazy" /><h3>{skill.title}</h3></div><Tags items={skill.items} /></Reveal>)}</div></div></section>;
}

function Journey() {
  return <section id="journey" className="section journey-section" aria-labelledby="journey-title"><div className="container"><SectionHeading eyebrow="LEARNING & GROWING" title="The journey so far." description="A foundation in computer applications. A habit of staying curious." id="journey-title" />
    <div className="journey-grid"><div><h3 className="subheading"><GraduationCap size={22} />Education</h3><div className="timeline">{education.map((item, i) => <Reveal variant="credential" className="timeline-item" delay={i * 0.1} key={item.degree}><span className="timeline-dot" /><p className="mono">{item.period}</p><h4>{item.degree}</h4><p>{item.institution}</p><span className="grade">{item.result}</span></Reveal>)}</div></div>
      <div><h3 className="subheading"><Award size={22} />Certifications & learning</h3><div className="certifications">{certifications.map((cert, i) => <Reveal variant="credential" className="certificate" key={cert.title} delay={i * 0.1}><span className="certificate-icon"><Award size={20} /></span><div><h4>{cert.title}</h4><p>{cert.issuer}{cert.date && ` · ${cert.date}`}</p></div></Reveal>)}</div><Link to="/resume" className="text-link credential-link">View credentials in my resume <FileText size={16} /></Link></div></div>
    <div className="achievement-grid">{achievements.map((item, i) => <Reveal variant="achievement" delay={i * 0.12} key={item.title} className="achievement"><Trophy size={21} /><div><h4>{item.title}</h4><p>{item.detail}</p></div></Reveal>)}</div>
  </div></section>;
}

export default function Home() {
  return <><Hero /><About /><Projects /><Skills /><Journey /><GitHubActivity /><Contact /></>;
}
