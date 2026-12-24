import { why } from '../config';

/** What a missed subscribe costs. Every figure here links to its source. */
export function Why() {
  return (
    <section id="why" className="band wrap">
      <div className="section-head wide">
        <h2>The biggest screen is where subscribers slip away</h2>
        <p>Someone enjoys your video on the TV and means to subscribe. The remote makes it a chore, the next video starts, and the moment is gone.</p>
      </div>
      <ul className="stats">
        {why.stats.map((s) => (
          <li key={s.figure}>
            <strong>{s.figure}</strong>
            <p>{s.text}</p>
            <a href={s.sourceUrl} target="_blank" rel="noopener">{s.source}</a>
          </li>
        ))}
      </ul>
      <h3 className="chain-title">What one missed tap turns into</h3>
      <ol className="chain">
        {why.chain.map((c) => <li key={c.title}><h4>{c.title}</h4><p>{c.text}</p></li>)}
      </ol>
    </section>
  );
}
