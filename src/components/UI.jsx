import { motion, useReducedMotion } from 'framer-motion';

const entrances = {
  default: { y: 28, scale: 0.98 },
  feature: { y: 44, scale: 0.9 },
  project: { y: 56, scale: 0.92 },
  skill: { y: 40, scale: 0.9 },
  credential: { y: 32, scale: 0.94 },
  achievement: { y: 32, scale: 0.91 },
  portrait: { y: 40, scale: 0.95 },
  repository: { y: 40, scale: 0.92 },
};

export function Reveal({ children, className = '', delay = 0, variant = 'default', as = 'div', ...props }) {
  const reduced = useReducedMotion();
  const entrance = entrances[variant] || entrances.default;
  const Component = motion[as];
  return <Component {...props} className={className}
    initial={{ opacity: 0, x: reduced ? 0 : entrance.x || 0, y: reduced ? 0 : entrance.y, scale: reduced ? 1 : entrance.scale || 1 }}
    whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
    viewport={{ once: false, amount: 0.12, margin: '0px 0px -48px 0px' }}
    transition={reduced ? { duration: 0.2 } : {
      default: { type: 'spring', stiffness: 220, damping: 21, mass: 0.9, delay },
      opacity: { duration: 0.28, delay, ease: 'easeOut' },
    }}>
    {children}
  </Component>;
}

export function SectionHeading({ eyebrow, title, description, id }) {
  return <Reveal className="section-heading"><p className="eyebrow">{eyebrow}</p><h2 id={id}>{title}</h2>{description && <p className="section-description">{description}</p>}</Reveal>;
}

export function Tags({ items }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
