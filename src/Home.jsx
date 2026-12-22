import { useState } from 'react';
import { Icon } from './Navigation';
import './home.css';

const actions = [['Syllabus','Syllabus Tracker'], ['Tests','Take a Test'], ['Chat','Study Chat'], ['Library','Library']];

function Badge({ badge, locked = false }) {
  return <div className={'home-badge' + (locked ? ' is-locked' : '')}>
    <span aria-hidden="true">{badge.icon}</span>
    <div><strong>{badge.name}</strong><p>{locked && 'Locked · '}{badge.description}</p></div>
  </div>;
}

function Achievements({ earned, locked, goal }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="home-block">
      <div className="home-heading"><h2><Icon name="Medal" size={21}/> Achievements</h2><span>{earned.length} earned</span></div>
      {goal && <div className="badge-goal">
        <span aria-hidden="true">{goal.badge.icon}</span>
        <div>
          <strong>Next badge · {goal.badge.name}</strong>
          <p>{goal.label}</p>
          <progress aria-label={goal.badge.name} value={goal.fraction} max="1"/>
        </div>
      </div>}
      {!earned.length && !goal && <p>Complete a topic or take a test to work towards your first badge.</p>}
      <div className="badge-shelf">
        {(expanded ? earned : earned.slice(0,3)).map(badge => <Badge key={badge.id} badge={badge}/>)}
        {expanded && locked.filter(b => b.id !== goal?.badge.id).map(badge => <Badge key={badge.id} badge={badge} locked/>)}
      </div>
      {(earned.length > 3 || locked.length > (goal ? 1 : 0)) &&
        <button className="home-link" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show fewer badges' : 'View all badges'}
        </button>}
    </section>
  );
}

// Keep 100% for a finished syllabus, even when just one topic remains.
function syllabusPercent(done, total) {
  return done === total ? 100 : Math.min(99, Math.round(done * 100 / total));
}

function Progress({ summary, setScreen }) {
  const [expanded, setExpanded] = useState(false);
  const { subjects, done, total } = summary;
  return (
    <section className="home-block">
      <div className="home-heading">
        <h2>Subject Progress</h2>
        <button className="home-link" onClick={() => setScreen('Analytics')}>Analytics <Icon name="Forward" size={14}/></button>
      </div>
      {total ? <>
        <div className="home-coverage">
          <strong>{syllabusPercent(done, total)}%</strong>
          <div>
            <b>Syllabus progress</b>
            <p>{done} of {total} topics complete · {subjects.length} {subjects.length === 1 ? 'subject' : 'subjects'} started</p>
          </div>
        </div>
        {(expanded ? subjects : subjects.slice(0,3)).map(row => (
          <div className="subject-row" key={row.key}>
            <div><strong>{row.subject}</strong><span>{row.done} / {row.total}</span></div>
            <progress aria-label={row.subject+' '+row.curriculum+' '+row.level} value={row.done} max={row.total}/>
            <p>{row.curriculum} {row.level} · {syllabusPercent(row.done, row.total)}% of syllabus topics</p>
            {row === subjects[0] && row.done < row.total && <p className="subject-next">
              {row.total - row.done === 1 ? 'One topic to go.' : (row.total - row.done) + ' topics to go.'}
              {' '}Next up · {(row.current || row.next).name}
            </p>}
          </div>
        ))}
        {subjects.length > 3 && <button className="home-link" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show fewer subjects' : 'View all '+subjects.length+' subjects'}
        </button>}
      </> : <p>Mark your first topic in progress in Syllabus Tracker to see it here.</p>}
    </section>
  );
}

export default function Home({ user, setScreen, name, greeting, streak, loading, summary, saved, practice, reviewTest, earned, locked, goal, openLesson, reminders }) {
  const [copied, setCopied] = useState('');
  const lesson = saved || summary?.next;
  async function copyId() {
    try {
      await navigator.clipboard.writeText(user.id);
      setCopied('Copied');
      setTimeout(() => setCopied(''), 2500);
    } catch { setCopied('Could not copy'); }
  }
  return (
    <div className="study-page home">
      <header>
        <p>{greeting} 👋</p>
        <h1>{name}’s Dashboard</h1>
        <button className="home-id" onClick={copyId} aria-live="polite">
          Student ID <strong>{user.id.slice(0,8)}…</strong>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <rect x="8" y="2" width="8" height="5" rx="1.5"/>
            <path d="M8 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M8 12h8M8 16h5"/>
          </svg>
          {copied || 'Copy'}
        </button>
      </header>
      <div className="home-streak">
        <div className="streak-count">
          <span aria-hidden="true">🔥</span>
          <div>
            <strong>{streak ? streak+'-day streak' : 'Study streak'}</strong>
            {streak > 0 && <div>{streak === 1 ? 'A great start!' : 'Keep it going!'}</div>}
          </div>
        </div>
        <a href={reminders} target="_blank" rel="noopener noreferrer">WhatsApp reminders</a>
      </div>
      <section className="home-lesson">
        {lesson ? <>
          <div className="lesson-label"><Icon name="Notes" size={19}/>{saved || lesson.inProgress ? 'Continue learning' : 'Next topic'}</div>
          <h2>{lesson.topic}</h2>
          <p>{lesson.subject} · {lesson.filter} {lesson.level}</p>
          <button onClick={() => openLesson(lesson)}>{saved ? 'Resume notes' : 'Open topic'} <Icon name="Forward" size={15}/></button>
        </> : loading ? <p role="status">Finding your next lesson…</p> : <>
          <h2>{summary?.total ? 'Choose your next topic' : 'Where would you like to start?'}</h2>
          <p>Select a subject and topic to open your study notes.</p>
          <button onClick={() => setScreen('Notes')}>Choose a topic <Icon name="Forward" size={15}/></button>
        </>}
      </section>
      <section className="home-tools">
        <h2>Quick Actions</h2>
        <div>{actions.map(([id,label]) =>
          <button key={id} onClick={() => setScreen(id)}><Icon name={id} size={21}/>{label}</button>)}</div>
      </section>
      {loading ? <p role="status">Loading progress…</p> : summary ?
        <Progress summary={summary} setScreen={setScreen}/> : <p>Progress is unavailable. Reopen Home to try again.</p>}
      <section className="practice">
        <div className="lesson-label"><Icon name="Tests" size={19}/>Ready to test yourself?</div>
        <h2>Practice Tests</h2>
        {practice ? <>
          <strong>{practice.title}</strong>
          <p>{practice.subject} · {practice.curriculum} {practice.level}</p>
          <p>{practice.questions[0].count} {practice.questions[0].count === 1 ? 'question' : 'questions'} · {practice.duration_minutes} min</p>
          <button className="study-action" onClick={() => reviewTest(practice.id)}>View instructions <Icon name="Forward" size={15}/></button>
        </> : <button className="study-action" onClick={() => setScreen('Tests')}>Browse tests <Icon name="Forward" size={15}/></button>}
      </section>
      {!loading && summary && <Achievements earned={earned} locked={locked} goal={goal}/>}
    </div>
  );
}
