import './learningAccess.css'
import { books, passes, weekly, tutorCents, usd } from './subscriptions.js'
import './subscriptions.css'

const prices = books.map(book => book.cents)
export default function SubscriptionCatalogue({ dark, learner, onJoin }) {
  return <section className="rif-plans" data-mode={dark === undefined ? undefined : dark ? 'night' : 'day'} aria-label="Subscription comparison">
    <span className="rp-label">Free pilot · Proposed prices in USD</span>
    <h2>{learner ? 'Plans for ' + learner : 'Compare study plans'}</h2>
    <p>Try the first chapter, Notes, flashcards and a checkpoint free. No payment is taken.</p>
    <div className="rp-panel">
      <h3>Monthly access</h3>
      <div className="rp-rate"><strong>One book</strong><span>{usd(Math.min(...prices))} – {usd(Math.max(...prices))}</span></div>
      <small>Choose a title in the Library. The price depends on the book.</small>
      {passes.map(p => <div className="rp-rate" key={p.name}><strong>{p.name}</strong><span>{usd(p.cents)}</span></div>)}
      <small>Each curriculum pass includes all its O-Level and A-Level books.</small>
      <div className="rp-result"><strong>Included with every book</strong><small>Use its Notes and flashcards for as long as your access lasts.</small></div>
    </div>
    <details><summary>Weekly access and extras</summary>
      <p>Eligible ZIMSEC O-Level books cost {usd(weekly.cents)} each for {weekly.days} days, with no automatic renewal.</p>
      <p>RIF AI is optional at {usd(tutorCents)} per month. Usage limits are under review. Paid teacher videos are separate.</p>
    </details>
    {onJoin && <button type="button" className="rp-join" onClick={onJoin}>Join the free pilot</button>}
  </section>
}
