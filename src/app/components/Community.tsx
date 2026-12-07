import logoMark from '../../assets/logo-mark.png';

/** Placeholder link: replace with the real community invite when Communate has it ready. */
const COMMUNITY_LINK = '[COMMUNITY LINK]';

const MEMBERS = [
  { a: 'A', x: 50, y: 6, s: 52 },
  { a: 'M', x: 86, y: 30, s: 44 },
  { a: 'S', x: 80, y: 74, s: 56 },
  { a: 'K', x: 34, y: 92, s: 44 },
  { a: 'R', x: 6, y: 62, s: 54 },
  { a: 'L', x: 12, y: 22, s: 46 },
];

/** Community built with Communate, shown before the booking form. */
export function Community() {
  return (
    <section className="sec community" id="community">
      <div className="wrap cm-grid">
        <div className="cm-copy">
          <p className="big rv">
            I am not building this <em>alone.</em>
          </p>
          <p className="lead rv" style={{ '--d': '.15s' }}>
            With Communate, I am setting up a community for people who want to learn order flow and options flow, ask
            questions, and grow together.
          </p>
          <ul className="cm-points rv" style={{ '--d': '.25s' }}>
            <li>Learn step by step, with people on the same path</li>
            <li>Share charts and ideas, and get real answers</li>
            <li>Stay close to how I read the market</li>
          </ul>
          <div className="cm-cta rv" style={{ '--d': '.35s' }}>
            <a className="btn btn-gold" href={COMMUNITY_LINK}>Join the community</a>
            <span className="cm-by">Community built by Communate</span>
          </div>
        </div>

        <div className="cm-orbit rv" style={{ '--d': '.1s' }} aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
            <circle cx="50" cy="50" r="30" fill="none" stroke="#D5B063" strokeOpacity=".35" strokeDasharray="1.2 2.2" />
            <circle cx="50" cy="50" r="46" fill="none" stroke="#D5B063" strokeOpacity=".18" />
          </svg>
          <div className="cm-core">
            <img src={logoMark} alt="" />
          </div>
          {MEMBERS.map((m) => (
            <span key={m.a} className="cm-av" style={{ left: `${m.x}%`, top: `${m.y}%`, width: m.s, height: m.s }}>
              {m.a}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
