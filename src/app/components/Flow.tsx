import orderFlowShot from '../../assets/of.jpg';
import optionsFlowShot from '../../assets/opt.jpg';

const SEE_ORDER = [
  'Who is more aggressive right now, buyers or sellers',
  'The price levels where heavy trading happens',
  'When strong buying or selling is being absorbed',
  'Whether a move has real participation behind it',
];
const SEE_OPTIONS = [
  'Where large trades are taking place',
  'The price levels that attract the most interest',
  'The time frames traders are focused on',
  'Whether the market expects calm or strong movement',
];

function Check({ items }: { items: string[] }) {
  return (
    <ul className="fl-list">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/** Order flow, options flow, and why I use them together. */
export function Flow() {
  return (
    <section className="sec flow" id="method">
      <div className="wrap">
        <p className="lead2 rv">
          Two ways to see inside the price. <span className="g">Stronger together.</span>
        </p>

        <article className="fl-row rv">
          <div className="fl-txt">
            <span className="fl-no" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 36V22M16 36V14M26 36V26M36 36V10M44 36H4" />
              </svg>
            </span>
            <h3 className="fl-h">Order flow shows me what is happening now.</h3>
            <p>
              A normal chart tells you the price went up or down. Order flow lets me look inside that move: how much
              traded, at which price, and whether buyers or sellers pushed harder. It is like watching the match instead
              of only reading the final score.
            </p>
            <p className="fl-k">With order flow I can see</p>
            <Check items={SEE_ORDER} />
          </div>
          <figure className="fl-fig">
            <div className="fr">
              <img src={orderFlowShot} alt="An order flow chart with volume markers and price zones" loading="lazy" />
            </div>
          </figure>
        </article>

        <article className="fl-row rev rv">
          <div className="fl-txt">
            <span className="fl-no" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 14h40M4 24h40M4 34h40" />
                <circle cx="30" cy="24" r="5" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <h3 className="fl-h">Options flow shows me where the big money is looking.</h3>
            <p>
              An option is a contract that gives its buyer the right to buy or sell at a set price within a set time.
              Large institutions use options heavily, so this activity gives me clues about where money is positioned,
              which levels may matter, and how big a move the market is preparing for.
            </p>
            <p className="fl-k">With options flow I can see</p>
            <Check items={SEE_OPTIONS} />
          </div>
          <figure className="fl-fig">
            <div className="fr">
              <img src={optionsFlowShot} alt="An options flow chart with key price levels" loading="lazy" />
            </div>
          </figure>
        </article>

        <div className="fl-both rv">
          <div className="fl-diagram" aria-hidden="true">
            <svg viewBox="0 0 640 320" preserveAspectRatio="xMidYMid meet">
              <rect x="0" y="96" width="640" height="36" fill="#D5B063" fillOpacity=".16" />
              <line x1="0" x2="640" y1="96" y2="96" stroke="#D5B063" strokeOpacity=".7" strokeDasharray="6 6" />
              <line x1="0" x2="640" y1="132" y2="132" stroke="#D5B063" strokeOpacity=".7" strokeDasharray="6 6" />
              <rect x="0" y="236" width="640" height="30" fill="#D5B063" fillOpacity=".1" />
              <line x1="0" x2="640" y1="236" y2="236" stroke="#D5B063" strokeOpacity=".5" strokeDasharray="6 6" />
              <path d="M10 250 L70 232 L120 244 L180 200 L230 214 L290 168 L340 182 L400 140 L450 150 L500 118" fill="none" stroke="#7BE85A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="500" cy="118" r="7" fill="#7BE85A" />
              <g transform="translate(528 70)">
                <rect x="0" y="0" width="96" height="124" rx="10" fill="#0A1F17" stroke="#D5B063" strokeOpacity=".5" />
                <rect x="10" y="14" width="34" height="10" rx="2" fill="#9B6BE0" fillOpacity=".8" />
                <rect x="10" y="30" width="50" height="10" rx="2" fill="#9B6BE0" fillOpacity=".8" />
                <rect x="10" y="46" width="22" height="10" rx="2" fill="#9B6BE0" fillOpacity=".8" />
                <rect x="10" y="68" width="30" height="10" rx="2" fill="#6BE04B" fillOpacity=".85" />
                <rect x="10" y="84" width="62" height="10" rx="2" fill="#6BE04B" fillOpacity=".85" />
                <rect x="10" y="100" width="44" height="10" rx="2" fill="#6BE04B" fillOpacity=".85" />
              </g>
            </svg>
            <span className="fl-tag t-lvl">Key level from options flow</span>
            <span className="fl-tag t-now">Buyers vs sellers from order flow</span>
          </div>
          <div className="fl-pair">
            <p>
              <b>Options flow is my map.</b> It highlights the important areas before I reach them.
            </p>
            <p>
              <b>Order flow is my view of the road.</b> It shows what is actually happening when I get there.
            </p>
            <p className="fl-sum">
              One gives me context and key levels. The other gives me timing. When price reaches a key level, I do not
              hope it will react. I watch how buyers and sellers behave, then I decide.
            </p>
          </div>
        </div>

        <p className="gq rv">
          Go beyond the <em>naked chart.</em>
        </p>
        <p className="gq-sub rv">
          A normal chart mainly shows the result of what already happened. With order flow and options flow I see the
          activity behind the candles, so my decisions rest on more evidence than shapes and lines.
        </p>
        <div className="cta-row rv" style={{ textAlign: 'center' }}>
          <a className="btn btn-gold" href="#apply">Book a session</a>
        </div>
      </div>
    </section>
  );
}
