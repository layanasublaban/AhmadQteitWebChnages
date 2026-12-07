import { CountUp } from '../hooks/CountUp';

export function Results() {
  return (
    <>
<section className="sec results sec-pad" id="results">
  <div className="wrap">
    <div className="head" style={{ marginBottom: '0' }}>
      <p className="big rv">Tested, then <em>measured.</em></p><p className="lead rv" style={{ '--d': '.2s' }}>Jan 1 to Nov 17, 2026. Simulated account.</p>
    </div>
    <div className="rep rv" id="stats">
      <div className="ledger" id="wf">
        <div className="arch-n">
          <span className="al">Net profit</span>
          <CountUp className="an" value={117235} prefix="$" />
          <i className="rule"></i>
          <div className="ar"><span>Gross profit</span><b>$169,850</b></div>
          <div className="ar"><span>Gross loss</span><b>−$52,615</b></div>
          <div className="split" aria-hidden="true"><i></i></div>
          <p className="as">Kept after losses: 69 cents of every dollar won.</p>
        </div>
      </div>
      <div className="panel rep-d">
        <p className="cap">Trade outcomes</p>
        <div className="donut" id="donut">
          <svg viewBox="0 0 200 200" role="img" aria-label="277 winning trades and 148 losing trades out of 425">
            <circle className="ring l" cx="100" cy="100" r="82" />
            <circle className="ring w" cx="100" cy="100" r="82" style={{ '--len': '335.8' }} transform="rotate(-90 100 100)" />
            <text x="100" y="104" textAnchor="middle" fill="#F2EEE3" fontFamily="Playfair Display,Georgia,serif" fontSize="40" fontWeight="600">425</text>
            <text x="100" y="126" textAnchor="middle" fill="#A3B5AB" fontFamily="Poppins,sans-serif" fontSize="11" letterSpacing="2">TRADES</text>
          </svg>
          <div className="legend">
            <div><i style={{ background: 'var(--gold)' }}></i>Winning trades<b>277</b></div>
            <div><i style={{ background: 'rgba(255,255,255,.3)' }}></i>Losing trades<b>148</b></div>
          </div>
        </div>
      </div>
      <div className="rep-tiles">
        <div className="rt"><b data-count="65" data-suf="%">65%</b><span>Win rate</span><div className="meter"><i></i></div></div>
        <div className="rt"><b data-count="275.85" data-dec="2" data-pre="$">$275.85</b><span>Expectancy per trade</span></div>
        <div className="rt"><b data-count="18720" data-pre="$">$18,720</b><span>Maximum drawdown</span></div>
      </div>
      <div className="rep-cta"><p>See how I read the market, one to one.</p><a className="btn btn-gold" href="#apply">Book a session</a></div>
    </div>
    <div className="cres rv"><div><b>[ Client result ]</b>[ Name, short quote, what changed ]</div><div><b>[ Client result ]</b>[ Name, short quote, what changed ]</div><div><b>[ Client result ]</b>[ Name, short quote, what changed ]</div></div>
<p className="note rv"><strong>Simulated results.</strong> These figures come from a test account, not live funds. Real trading can differ, and past results do not promise future ones.</p>
  </div>
</section>


    </>
  );
}
