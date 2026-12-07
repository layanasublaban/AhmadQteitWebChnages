const STEPS = [
  'Two years on the naked chart. Some wins, some losses, and no system I could repeat.',
  'Then I found order flow, a deeper way to see what the market is really doing.',
  'A full year in order flow, and in the first months 9 to 12 hours a day on the chart.',
  'I backtested and forward tested it until it became a model I can measure.',
  'Today I share it, and work one to one with a few people.',
];

export function Story() {
  return (
    <section className="sec story" id="story">
      <div className="wrap">
        <p className="lead2 rv">
          Three years in the market.<br /><span className="g">Two on the naked chart, one in order flow.</span>
        </p>
        <ol className="tl">
          {STEPS.map((t, i) => (
            <li className="rv" key={t} style={{ '--d': `${i * 0.08}s` }}>
              <b>{String(i + 1).padStart(2, '0')}</b>
              <p>{t}</p>
            </li>
          ))}
        </ol>
        <div className="cta-row rv" style={{ textAlign: 'center' }}>
          <a className="btn btn-gold" href="#apply">Book a session</a>
        </div>
      </div>
    </section>
  );
}
