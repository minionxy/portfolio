import github from 'devicon/icons/github/github-original.svg';
import linkedin from 'devicon/icons/linkedin/linkedin-plain.svg';

export function Github({ size = 20, className = '' }) {
  return <img className={`brand-icon ${className}`} src={github} width={size} height={size} alt="" aria-hidden="true" />;
}

export function Linkedin({ size = 20, className = '' }) {
  return <img className={`brand-icon ${className}`} src={linkedin} width={size} height={size} alt="" aria-hidden="true" />;
}
