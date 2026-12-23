import './learningAccess.css'
import { useState } from 'react'
import { boards, books, passes, weekly, tutorCents, usd, compareMonthly } from './subscriptions.js'
import './subscriptions.css'

export default function SubscriptionCatalogue({ dark, learner, onJoin }) {
  const [counts, setCounts] = useState({ [books[0].id]: 1 })
  const [tutor, setTutor] = useState(false)
  const quote = compareMonthly(counts, tutor)
  const [boardChoice, choose] = useState(boards[0])
  const change = (id, n) => setCounts(current => ({ ...current, [id]: n }))
  return <section className="rif-plans" data-mode={dark === undefined ? undefined : dark ? 'night' : 'day'} aria-label="Subscription comparison">
    <span className="rp-label">Free pilot · Proposed prices in USD</span>
    <h2>{learner ? 'Plans for ' + learner : 'Compare study plans'}</h2>
    <p>Try the first chapter, Notes, flashcards and a checkpoint free. Full books include their Notes and flashcards while access is active. No payment is taken.</p>
    <div className="rp-panel">
      <div className="rp-head"><h3>Books per month</h3>
        <button type="button" onClick={() => { setCounts({}); setTutor(false) }}>Clear</button>
      </div>
      <p>Choose books by depth. Switching curriculum keeps your selections.</p>
      <div className="rp-switch">{boards.map(b => <button type="button" key={b} aria-pressed={boardChoice===b} onClick={()=>choose(b)}>{b} ({books.filter(x=>x.board===b).reduce((n,x)=>n+(counts[x.id]||0),0)})</button>)}</div>
      {books.filter(b=>b.board===boardChoice).map(({ id, board, name, cents }) => {
        const n = counts[id] || 0
        const label = board + ' ' + name
        return <div className="rp-row" key={id}>
          <div><strong>{name}</strong><small>{usd(cents)} each</small></div>
          <div className="rp-step">
            <button type="button" aria-label={'Remove one ' + label + ' book'} disabled={!n} onClick={() => change(id, n - 1)}>−</button>
            <span>{n}</span>
            <button type="button" aria-label={'Add one ' + label + ' book'} disabled={n >= 20} onClick={() => change(id, n + 1)}>+</button>
          </div>
        </div>
      })}
      <label className="rp-row">
        <span><strong>RIF AI · optional</strong><small>+{usd(tutorCents)} per month · Usage limits under review</small></span>
        <input type="checkbox" checked={tutor} onChange={e => setTutor(e.target.checked)} />
      </label>
      <div className="rp-result" aria-live="polite" aria-atomic="true">
        {quote ? <>
          <div className="rp-label">Lowest monthly price</div>
          <div className="rp-total"><strong>{quote.pass?.name || 'Individual books'}{tutor && ' + AI'}</strong><b>{usd(quote.total)}</b></div>
          {quote.pass && <small>{quote.saving
            ? 'Save ' + usd(quote.saving) + ' on books with this pass.'
            : 'The whole curriculum costs the same as your selection.'}</small>}
          {tutor && <small>{usd(quote.base)} for books + {usd(tutorCents)} for RIF AI</small>}
        </> : <strong>Select a book to compare monthly prices.</strong>}
      </div>
    </div>
    <h3>Curriculum passes</h3>
    <p>Each monthly pass covers all available O-Level and A-Level books in the selected curriculum.</p>
    {passes.map(p => <div className="rp-rate" key={p.name}><strong>{p.name}</strong><span>{usd(p.cents)}/month</span></div>)}
    <p>Books, Notes and flashcards are available for the length of the pass. Paid teacher videos are separate.</p>
    <div className="rp-week">
      <h3>Studying for one week?</h3>
      <p>{usd(weekly.cents)} for one ZIMSEC O-Level Foundation book for {weekly.days} days. Prepaid, with no automatic renewal. Four passes would cost {usd(weekly.cents * 4)}. A month costs {usd(books[0].cents)}.</p>
    </div>
    {onJoin && <button type="button" className="rp-join" onClick={onJoin}>Join the free pilot</button>}
  </section>
}
