import { Icon } from './Navigation';
import './studyPages.css';

export function PageTitle({ children, back, privatePage }) {
  return (
    <header className="study-title">
      {back && <button className="back-link" onClick={back}><Icon name="Back" size={16}/> More</button>}
      {privatePage && <span className="private-mark"><Icon name="Admin" size={15}/> Private</span>}
      <h1>{children}</h1>
    </header>
  );
}

export function MoreView({ isAdmin, setScreen, name, isDark, setIsDark, handleLogout }) {
  const groups = [
    ['Study tools', [['Flashcards','Flashcards'], ['Syllabus','Syllabus Tracker'], ['Videos','Video Lessons']]],
    ['Progress', [['Analytics','Study Analytics'], ['Leaderboard','Leaderboard']]],
    ['Dashboards', [['Teacher','Teacher Dashboard'], ['Parent','Parent Dashboard'], ...(isAdmin ? [['Admin','Admin']] : [])]],
  ];
  return (
    <div className="study-page">
      <PageTitle>More</PageTitle>
      <details className="my-profile">
        <summary>Profile <span>{name}</span></summary>
        <button className="tool" onClick={() => setIsDark(!isDark)}>
          <Icon name={isDark ? 'Sun' : 'Moon'} size={20} />Use {isDark ? 'light' : 'dark'} mode
        </button>
        <button className="tool" onClick={handleLogout}><Icon name="Logout" size={20} />Log out</button>
      </details>
      {groups.map(([title, items]) =>
        <section className="tool-group" key={title}>
          <h2>{title}</h2>
          {items.map(([id,label]) =>
            <button className="tool" key={id} onClick={() => setScreen(id)}>
              <Icon name={id} size={24}/>{label}<Icon name="Forward" size={16}/>
            </button>
          )}
        </section>
      )}
    </div>
  );
}

export function EmptyReview({ title, children, video }) {
  return (
    <div className="review-empty">
      <svg width="86" height="72" viewBox="0 0 88 72" aria-hidden="true">
        {[1,-1].map(sign => <g key={sign} transform={'translate(44 65) scale('+sign+' 1)'} fill="currentColor">
          <path d="M-7 1Q33-4 28-44" fill="none" stroke="currentColor"/>
          {Array.from({length:7},(_,i)=><g key={i} transform={'rotate('+(-i*13)+' 0 -32) translate(0 -1)'}>
            <path d="M8 0Q11-7 21-7 16-1 8 0Zm1 0q6 5 15 0-7-2-15 0Z" opacity={1-i*.05}/>
          </g>)}
        </g>)}
        {video ? <path d="M37 21v21l17-10.5Z" fill="currentColor"/>
          : <path d="M32 24h24v15H44l-6 5v-5h-6ZM37 29h14m-14 5h9" stroke="currentColor" strokeWidth="1.7" fill="none"/>}
      </svg>
      <h2>{title}</h2><p>{children}</p>
    </div>
  );
}

function ScoreLine({ history }) {
  const points = history.map(({score}, i) => [4 + i * 292 / (history.length - 1), 83 - score * .78]);
  const line = points.map(p => p.join(',')).join(' ');
  return (
    <figure className="score-line">
      <svg viewBox="0 0 300 88" aria-hidden="true">
        <defs><linearGradient id="score-fill" x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".24"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/>
        </linearGradient></defs>
        {[5,44,83].map(y => <path key={y} d={'M4 '+y+'h292'} stroke="currentColor" strokeDasharray="2 4" opacity=".4"/>)}
        <polygon points={'4,84 '+line+' 296,84'} fill="url(#score-fill)"/>
        <polyline points={line} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" fill="none"/>
        {points.map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r="2.9" stroke="currentColor" strokeWidth="1.5" fill={i===points.length-1?'currentColor':'var(--sheet)'}/>)}
      </svg>
      <figcaption>Last {history.length} scores <span>Latest {history.at(-1).score}%</span></figcaption>
    </figure>
  );
}

export function Results({ stats, back }) {
  const history = stats.testHistory;
  const active = stats.subjectBreakdown.length;
  return (
    <div className="study-page">
      <PageTitle back={back}>Study Analytics</PageTitle>
      <section className="score-panel">
        <div className="score-head">
          <div><h2>Test average</h2><strong>{history.length ? stats.avgScore+'%' : '—'}</strong></div>
          <div className="score-best">Personal best<b>{history.length ? stats.bestScore+'%' : '—'}</b></div>
        </div>
        {history.length > 1 && <ScoreLine history={history}/>}
        {!history.length && <p>Your scores will appear after your first marked test.</p>}
        {history.length > 0 && <details>
          <summary>Recent test scores</summary>
          {[...history].reverse().map((item,i) => <div className="record" key={i}><span>{item.name}</span><b>{item.score}%</b></div>)}
        </details>}
      </section>
      <section className="study-section">
        <h2>Study activity</h2>
        <dl className="activity">
          {[['Syllabus','Topics completed',stats.doneTopics],['Tests','Tests taken',stats.totalTests],
            ['Flame','Study streak',stats.streak+' '+(stats.streak===1?'day':'days')],['Medal','Badges earned',stats.badges],
            ['Chat','Chat messages',stats.totalMessages],['Library','Subjects studied',active]
          ].map(([icon,label,value]) => <div key={icon}><dt><Icon name={icon} size={20}/>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </section>
      <section className="study-section">
        <h2>Topics completed</h2>
        {!active && <p>Complete a topic to see it here.</p>}
        {stats.subjectBreakdown.map(row => <div className="record" key={row.subject}>
          <span>{row.subject}</span><b>{row.count} {row.count===1?'topic':'topics'}</b>
        </div>)}
      </section>
      {stats.subjectAverages.length > 0 && <section className="study-section">
        <h2>Test averages by subject</h2>
        <p>Lowest average first, to help plan revision.</p>
        {stats.subjectAverages.map(row => <div className="record" key={row.subject}>
          <span>{row.subject}</span><b>{row.avg}%</b>
        </div>)}
      </section>}
    </div>
  );
}
