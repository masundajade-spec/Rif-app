import { Icon } from './Navigation';
import './studyPages.css';

function Horizon() {
  // Ink silhouette with gilt outlines. The drawing can crop on narrow screens.
  return (
    <svg className="horizon" preserveAspectRatio="xMaxYMax meet" viewBox="0 0 260 106" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="dawn" x2="0" y2="1">
          <stop stopColor="#f3d49b"/><stop offset="1" stopColor="#b98849"/>
        </linearGradient>
      </defs>
      <circle cx="144" cy="70" r="26" fill="url(#dawn)"/>
      <g stroke="currentColor" strokeWidth=".65">
        <circle cx="144" cy="70" r="30" opacity=".65"/>
        <circle cx="144" cy="70" r="36" strokeDasharray="1 3" opacity=".55"/>
        <path d="M20 77q22 2 32-3l24-6 12 2 19-5 11 2 23-1 15 4 50-11 29 3 25-10l4 0v56H0" fill="var(--paper)" />
        <path d="M2 81q72-13 116-5t90-1l52-8h4v41H0" fill="var(--paper)" />
        <path d="M70 86q42 0 70-4l52-4 39 1 29-5h4v34H65" fill="var(--paper)" />
        <path d="M5 86h43m-19 3h60m-20-7h18m-3-4h25m-8-5h19m-5 1h14m6 3h14m-30 13h17m-6-4h52m-23 2h43m10-15h30m-10-5h27M175 93h73m-77 3h49" opacity=".57"/>
      </g>
      <g fill="currentColor">
        <path d="M203 86l-16 1c13-4 13-12 12-21l-7-10-15-5 1-2 16 5 5 5-1-21h2l2 18 11-12 2 1-11 16 17-6 10-11 1 2-9 12-18 8q-3 19 13 20l-10 1Z"/>
        <path d="M142 46q-1-3 6-4-1-4 10-4 0-5 11-3 4-4 11-2 4-6 12-5 9-7 20-3 8-2 11 4 10-1 14 3 13 0 12 6 9 2 5 5l-11 1q-5 4-14 1l-8-1-8 2-5-4q-12 4-16-1l-8 3-15-1-9 5-11-1Z"/>
        <path d="M152 51q7-6 13-4 4-5 17-2 10 0 9 5l-7 1-4 2-12-2-8 2Zm58 3q-1-4 5-5l8-2 7 1 7-3 7 1q7-1 7 4l-5 2-12-1-6 3-8-1ZM91 34q5-2 8 1 3-5 9-4-6 1-9 7-2-4-8-4Zm-12 9q3-1 6 1 2-3 6-3-4 1-6 5Zm36-15q2-3 6-3-5 2-6 5-3-3-6-3 3-1 6 1Z"/>
        {Array.from({length:37},(_,i)=>
          <ellipse key={i} cx={149+i*2.8} cy={42-Math.sin(i*.093)*14+Math.sin(i*3.7)*2} rx={3+i%3} ry={1+i%4*.55}/>
        )}
      </g>
      <path d="M171 39l10-3 6 2m2-4 11-4 6 2m8 5 7-3 8 2m-30 44 3-15" stroke="var(--paper)" opacity=".6"/>
    </svg>
  );
}

export function PageTitle({ children, back, privatePage }) {
  return (
    <header className="study-title">
      <Horizon />
      {back ? <button className="back-link" onClick={back}><Icon name="Back" size={16}/> More</button>
        : <div className="rif-mark"><Icon name="Notes" size={20}/> RIF</div>}
      {privatePage && <span className="private-mark"><Icon name="Admin" size={15}/> Private</span>}
      <h1>{children}</h1>
    </header>
  );
}

export function MoreView({ isAdmin, setScreen }) {
  const groups = [
    ['Study tools', [['Flashcards','Flashcards'], ['Syllabus','Syllabus Tracker'], ['Videos','Video Lessons']]],
    ['Progress', [['Analytics','Study Analytics'], ['Leaderboard','Leaderboard']]],
    ['Dashboards', [['Teacher','Teacher Dashboard'], ['Parent','Parent Dashboard'], ...(isAdmin ? [['Admin','Admin']] : [])]],
  ];
  return (
    <div className="study-page">
      <PageTitle>More</PageTitle>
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
