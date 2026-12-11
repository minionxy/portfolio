import { Download, ExternalLink } from 'lucide-react';
import { asset, profile } from '../data';

export default function Resume() {
  return <section className="container resume-page standalone"><p className="eyebrow">EXPERIENCE, EDUCATION & PROJECTS</p><h1>My resume.</h1><p>A closer look at my background and the work I’ve been part of.</p><div className="resume-actions"><a className="button primary" href={asset(profile.resume)} download><Download size={17} />Download PDF</a><a className="button secondary" href={asset(profile.resume)} target="_blank" rel="noreferrer"><ExternalLink size={17} />Open PDF in a new tab</a></div><iframe title="Gautham Krishna R. resume PDF" src={asset(profile.resume)} className="resume-preview" /><p className="resume-help">If the preview isn’t supported by your browser, open or download the PDF above.</p></section>;
}
