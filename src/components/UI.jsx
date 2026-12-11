import { motion, useReducedMotion } from 'framer-motion';

const entrances = {
  default: { y: 22, duration: 0.65 },
  feature: { y: 20, scale: 0.985, duration: 0.6 },
  project: { y: 28, scale: 0.99, duration: 0.7 },
  skill: { y: 14, duration: 0.5 },
  credential: { x: -12, y: 0, duration: 0.55 },
  achievement: { y: 12, duration: 0.5 },
  portrait: { y: 20, scale: 0.98, duration: 0.8 },
  repository: { y: 16, duration: 0.55 },
};

export function Reveal({ children, className = '', delay = 0, variant = 'default', as = 'div', ...props }) {
  const reduced = useReducedMotion();
  const entrance = entrances[variant] || entrances.default;
  const Component = motion[as];
  return <Component {...props} className={className}
    initial={{ opacity: 0, x: reduced ? 0 : entrance.x || 0, y: reduced ? 0 : entrance.y, scale: reduced ? 1 : entrance.scale || 1 }}
    whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
    viewport={{ once: false, amount: 0.1 }}
    transition={{ duration: reduced ? 0.25 : entrance.duration, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </Component>;
}

export function SectionHeading({ eyebrow, title, description, id }) {
  return <Reveal className="section-heading"><p className="eyebrow">{eyebrow}</p><h2 id={id}>{title}</h2>{description && <p className="section-description">{description}</p>}</Reveal>;
}

export function Tags({ items }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
