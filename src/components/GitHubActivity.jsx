import { Github } from './BrandIcons';
import { useEffect, useState } from 'react';
import { GitFork, Star, RefreshCw, BookOpen } from 'lucide-react';
import { profile } from '../data';
import { activityDays } from '../utils';
import { Reveal } from './UI';

let cache;
async function fetchJson(url, signal) {
  const response = await fetch(url, { signal, headers: { Accept: 'application/vnd.github+json' } });
  if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error('Unexpected GitHub response');
  return data;
}

export default function GitHubActivity() {
  const [state, setState] = useState(cache || { loading: true });
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (cache && Date.now() - cache.time < 600000 && retry === 0) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    let active = true;
    setState({ loading: true });
    Promise.allSettled([
      fetchJson(`https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=100`, controller.signal),
      fetchJson(`https://api.github.com/users/${profile.githubUser}/events/public?per_page=100`, controller.signal),
    ]).then(([repos, events]) => {
      if (!active) return;
      const next = { loading: false, repos: repos.status === 'fulfilled' ? repos.value : null, events: events.status === 'fulfilled' ? events.value : null, time: Date.now() };
      setState(next);
      if (next.repos && next.events) cache = next;
    }).finally(() => clearTimeout(timeout));
    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [retry]);

  const repos = state.repos?.filter(repo => !repo.fork && !repo.archived && !profile.hiddenRepositories.includes(repo.name.toLowerCase())).slice(0, 4);
  const days = activityDays(state.events || []);
  const eventCount = days.reduce((sum, day) => sum + day.count, 0);

  return <section className="section github-section" id="github" aria-labelledby="github-title">
    <div className="container">
      <Reveal className="section-heading horizontal">
        <div><p className="eyebrow">ALWAYS BUILDING</p><h2 id="github-title">A look behind the code.</h2><p className="section-description">Projects, experiments, and the learning in between.</p></div>
        <a className="button secondary" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} />Explore my GitHub</a>
      </Reveal>
      {state.loading ? <div className="github-loading" role="status"><span className="skeleton" /><span className="skeleton" /><span>Loading public GitHub activity…</span></div> : <>
        {state.events ? <Reveal className="activity-card" variant="feature">
          <div className="activity-heading"><div><h3>Recent public activity</h3><p>Last 30 days · {eventCount} public {eventCount === 1 ? 'event' : 'events'} in the recent feed</p></div><Github size={26} /></div>
          <div className="activity-grid" role="img" aria-label={`${eventCount} recent public GitHub events across the last 30 days. This is public activity, not a complete contribution count.`}>
            {days.map(day => <span key={day.date} className={`activity-day level-${Math.min(day.count, 4)}`} title={`${day.date}: ${day.count} public events`} />)}
          </div>
          <div className="activity-caption"><span>{days[0].date} — {days[29].date}</span><a href={`${profile.github}?tab=overview`} target="_blank" rel="noreferrer">Full contribution history</a></div>
        </Reveal> : <div className="api-error" role="status">GitHub activity is temporarily unavailable. You can still explore my profile.</div>}
        {repos ? <div className="repo-grid">{repos.length ? repos.map((repo, i) => <Reveal as="a" variant="repository" delay={i * 0.12} className="repo-card" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id}>
          <div className="repo-title"><BookOpen size={18} /><h3>{repo.name}</h3></div>
          <p>{repo.description || 'A public project from my GitHub workspace.'}</p>
          <div className="repo-meta"><span>{repo.language || 'Repository'}</span><span><Star size={14} />{repo.stargazers_count}</span><span><GitFork size={14} />{repo.forks_count}</span></div>
        </Reveal>) : <p>No public repositories are available right now.</p>}</div> : <div className="api-error" role="status">Repositories couldn’t be loaded. Visit GitHub to see the latest projects.</div>}
        {(!state.repos || !state.events) && <button className="text-button" onClick={() => setRetry(value => value + 1)}><RefreshCw size={16} />Try again</button>}
      </>}
    </div>
  </section>;
}
