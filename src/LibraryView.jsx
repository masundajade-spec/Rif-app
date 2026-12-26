import { chemistryDrafts, chemistryOrder, isChemistry, chemistryOutline, isChemistryChapter, isPhysics, isBook, bookRows } from './bookIndex.js'
import { withLocal } from './bookClient.js'
import PhysicsEntry from './PhysicsEntry'
import StudyFigure from './StudyFigure'
import { illustrated } from './illustratedLessons'
import { CourseFilters } from './CourseFilters';
import { keyOf } from './homeStudy'
import { priceFor, usd } from './subscriptions'
import SubscriptionCatalogue from './SubscriptionCatalogue.jsx'
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Icon } from './Navigation';
import { allRows } from './homeStudy';
import { notePosition } from './readingState';
import { supabase } from './supabase';
import { catalogue, filterGuides, lessonFor } from './libraryShelf';
import './library.css';

const initial = { board: '', level: '', query: '', mine: false };

// Small line engravings keep the covers legible and avoid downloading images.
const covers = [
  [/math|statistics|technical graphics/i, '#263f60', 'M5 39H55L30 5ZM5 39L30 24L55 39M30 24V5M17 22H43M30 24V39'],
  [/biology|agriculture|environment|animal|crop|food/i, '#20493d', 'M12 41L41 12M17 35Q9 10 47 6Q46 40 17 35ZM26 26V16M33 19H42M23 30H34'],
  [/science|physics|chemistry|technology|ict/i, '#34406a', 'M6 23a24 8 0 1 0 48 0a24 8 0 1 0-48 0M18 3C36 0 56 44 42 43S4 4 18 3ZM42 3C24 0 4 44 18 43S56 4 42 3ZM28 23a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
  [/econom|account|business|commerce|law|history/i, '#653641', 'M5 16L30 4L55 16ZM9 20H51M9 36H51M5 40H55M14 20V36M18 20V36M28 20V36M32 20V36M42 20V36M46 20V36'],
  [/geography|global|tourism/i, '#28505a', 'M10 23a20 20 0 1 0 40 0a20 20 0 1 0-40 0M10 23H50M30 3V43M30 3Q8 23 30 43Q52 23 30 3M14 11Q30 20 46 11M14 35Q30 26 46 35'],
  [/.*/, '#513650', 'M9 42L44 10M18 34C15 18 30 5 51 4L45 16L34 19L41 20Q33 33 18 34ZM26 25L27 16M10 42H37'],
];

function Cover({ guide, onOpen }) {
  const [, colour, path] = covers.find(([test]) => test.test(guide.subject));
  return <button className="guide" onClick={onOpen} style={{ '--cloth': colour }}>
    <span className="binding">
      <span>{guide.curriculum} · {guide.level}</span>
      <svg viewBox="0 0 60 46" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg>
      <strong>{guide.subject}</strong>
    </span>
    <span className="guide-caption">{guide.activity ? guide.activity.done+' of '+guide.topics.length+' done'
      : guide.topics.length+(guide.topics.length === 1 ? ' topic' : ' topics')} <Icon name="Forward" size={14}/></span>
  </button>;
}

export default function LibraryView({ user, openLesson, openPractice }) {
  const [info,setInfo] = useState(new Map());
  const [shelf, setShelf] = useState(null);
  const [attempt, retry] = useState(0);
  const [filters, setFilters] = useState(initial);
  const [guide, setGuide] = useState(null);
  const heading = useRef(null);
  const previous = useRef(null);

  useEffect(() => {
    let active = true;
    const failed = () => { if (active) setShelf({ failed: true }); };
    // Older free pilots have no access RPC. Permissions are enforced by
    // Postgres and the generation endpoint even when this display is offline.
    Promise.resolve(supabase.rpc('rif_guide_info')).then(({data})=>{
      if (active && Array.isArray(data)) setInfo(new Map(data.map(item=>[keyOf(item),item])))
    }).catch(()=>{})
    Promise.all([
      allRows(() => supabase.from('syllabus_topics')
        .select('id,subject,curriculum,level,topic_name,topic_order', {count:'exact'}).order('id')),
      allRows(() => supabase.from('student_progress')
        .select('topic_id,status,updated_at', {count:'exact'}).eq('user_id',user.id).order('topic_id')),
    ]).then(([topics, progress]) => {
      if (!active) return;
      if (!topics?.length) return failed();
      setShelf({ ...catalogue(bookRows(topics), withLocal(progress || [],user.id), notePosition(user.id)), progressMissing: !progress });
    }).catch(failed);
    return () => { active = false; };
  }, [user.id, attempt]);

  useLayoutEffect(() => {
    if (guide) {
      heading.current.focus();
      heading.current.closest('main').scrollTop = 0;
    } else if (previous.current) {
      const { index, scroll } = previous.current;
      const main = heading.current.closest('main');
      main.querySelectorAll('.guide')[index]?.focus({preventScroll: true});
      main.scrollTop = scroll;
      previous.current = null;
    }
  }, [guide]);

  if (!shelf) return <div className="study-page library" role="status">Opening your library…</div>;
  if (shelf.failed) return <div className="study-page library">
    <h1>Library</h1><p role="alert">We couldn’t load your guides. Check your connection and try again.</p>
    <button className="shelf-link" onClick={() => { setShelf(null); retry(attempt+1); }}>Try again</button>
  </div>;

  const { guides, resume, next } = shelf;
  const suggestion = resume || next;
  const results = filterGuides(guides, filters);
  const term = filters.query.trim().toLowerCase();
  const change = update => { setFilters({ ...filters, ...update }); };

  const access=guide && info.get(guide.key)
  const example=guide && illustrated({...guide,topic:guide.topics[0].topic_name})
  const physics=guide && isPhysics(guide) && guide.topics[0].topic_name==='General Physics'
  const chemistry=isChemistry(guide)
  const outline=chemistry ? chemistryOutline(guide.topics) : guide?.topics
  const offer=!chemistry && access?.depth && priceFor(guide,access.depth)
  if (guide) return <div className="study-page library">
    <button className="shelf-link" onClick={() => setGuide(null)}><Icon name="Back" size={16}/> Library</button>
    <p>{guide.curriculum} · {guide.level}</p>
    <h1 ref={heading} tabIndex={-1}>{guide.subject}</h1>
    {physics && <PhysicsEntry/>}
    <section className="rif-access">
      <small>{chemistry?'RIF Chemistry · 5070 · 2026–2028':physics?'RIF Physics · 5054 · 2026–2028 · Review edition':isBook(guide)?'RIF textbook · 4037 · 2025–2027 · Review edition':'Starter lesson · Partial coverage'}</small>
      <h3>{outline[0].topic_name}</h3>
      {!chemistry && example && <StudyFigure kind={example.figure}/>}
      <p>{chemistry?'Free draft · Explore four interactive diagrams, review the notes and try the checkpoint.':'Read the Notes, review flashcards and try a checkpoint. Your progress stays with you.'}</p>
      <button onClick={() => openLesson(lessonFor(guide,outline[0].topic_name,null))}>Read free chapter</button>
    </section>
    {access && !chemistry && <p>{access.pilot?'Free during the pilot':access.full_access?'Full access active':'Sample access'}
      {offer && ' · '+usd(offer.cents)+'/month'}</p>}
    {!chemistry && <details className="rp-details"><summary>Compare study plans</summary><SubscriptionCatalogue /></details>}
    {chemistry && <p>Practice sets may use other syllabuses. Check the paper title before starting.</p>}
    <button className="shelf-link" onClick={() => openPractice({subject:guide.subject, curriculum:guide.curriculum, level:guide.level})}>
      Find practice for this subject <Icon name="Forward" size={16}/>
    </button>
    <p>{chemistry?chemistryDrafts.length+' of '+chemistryOrder.length+' textbook units drafted. Other topics have study guides or are planned.':physics?'Six textbook units with worked examples, diagrams, revision notes and practice. Independent RIF review edition.':isBook(guide)?'17 chapters with worked examples, revision notes and practice. Independent RIF material under review.':'Syllabus outline · Some topics have starter lessons or AI-generated notes. Coverage varies by topic.'}</p>
    <ol className="guide-topics">{outline.map((row,i) => row.planned ?
      <li key={row.topic_name}><button disabled><span>{i+1}</span>
        <span><strong>{row.topic_name}</strong><small>Planned unit</small></span>
      </button></li> :
      <li key={row.id}>
        <button disabled={i>0 && access?.full_access===false} onClick={() => openLesson(lessonFor(guide,row.topic_name,resume))}>
          <span>{i+1}</span>
          <span>
            <strong>{term && row.topic_name.toLowerCase().includes(term) ? <mark>{row.topic_name}</mark> : row.topic_name}</strong>
            {physics && <small>{['1.1–1.8 · Motion, forces and energy','2.1–2.3 · Thermal physics','3.1–3.4 · Waves','4.1–4.6 · Electricity and magnetism','5.1–5.2 · Nuclear physics','6.1–6.2 · Space physics'][i]}</small>}
            {chemistry && row.topic_name==='Atomic Structure' && <small>2.1–2.7 · Atoms, elements, compounds and bonding · {access?.full_access===false?'Full access required':'Review draft'}</small>}
            {chemistry && row.topic_name==='Stoichiometry' && <small>3.1–3.3 · Formulae, relative masses and the mole · {access?.full_access===false?'Full access required':'Review draft'}</small>}
            {chemistry && row.topic_name==='Electrochemistry' && <small>4.1–4.2 · Electrolysis and fuel cells · {access?.full_access===false?'Full access required':'Review draft'}</small>}
            {chemistry && row.topic_name==='Experimental Techniques' && <small>Methods and chemical analysis</small>}
            {chemistry && !isChemistryChapter({...guide,topic:row.topic_name}) && <small>Study guide · Textbook planned</small>}
            {!chemistry && i>0 && access?.full_access===false && <small>Full book required</small>}
            {i===0 && <small className="free-label">Free chapter</small>}
            {row.local && <small>Progress on this device</small>}
            {row.status === 'done' && <small>Completed</small>}
            {row.status === 'in_progress' && <small>In progress</small>}
          </span>
          <Icon name="Forward" size={16}/>
        </button>
      </li>)}</ol>
  </div>;

  return <div className="study-page library">
    <h1 ref={heading}>Library</h1>
    <p>RIF study guides · First chapter free</p>
    <details className="rp-details">
      <summary>Compare future study plans</summary>
      <SubscriptionCatalogue />
    </details>
    {suggestion && !term && !filters.board && !filters.level && !filters.mine &&
      <button className="library-resume" onClick={() => openLesson(suggestion)}>
        <span><Icon name="Notes" size={18}/>{resume ? 'Continue reading' : 'Recommended next'}</span>
        <strong>{suggestion.topic}</strong>
        <small>{suggestion.subject} · {suggestion.filter} {suggestion.level}</small>
        <Icon name="Forward" size={19}/>
      </button>}
    <input type="search" aria-label="Search subjects or topics" placeholder="Search subjects or topics"
      value={filters.query} onChange={e => change({query:e.target.value})}/>
    <CourseFilters allowAll board={filters.board} level={filters.level}
      onBoard={board => change({board})} onLevel={level => change({level})} />
    <div className="shelf-tabs">
      <button aria-pressed={!filters.mine} onClick={() => change({mine:false})}>Browse all</button>
      <button aria-pressed={filters.mine} onClick={() => change({mine:true})}>My subjects</button>
    </div>
    <p role="status">{results.length} {results.length === 1 ? 'guide' : 'guides'} · Textbooks and study notes</p>
    {shelf.progressMissing && <p>Progress is unavailable. You can still browse all guides.</p>}
    {results.length ? <>
      <div className="book-shelf">{results.map((item,index) =>
        <Cover key={item.key} guide={item} onOpen={() => {
          previous.current = { index, scroll: heading.current.closest('main').scrollTop };
          setGuide(item);
        }}/>)}</div>
    </> : <>
      <p>{filters.mine && !term && !filters.board && !filters.level
        ? 'Subjects appear here when you start them in Syllabus Tracker.'
        : 'No matching guides. Try a different subject or level.'}</p>
      <button className="shelf-link" onClick={() => change(initial)}>Browse all guides</button>
    </>}
  </div>;
}
