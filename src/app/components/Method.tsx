import optionsFlowShot from '../../assets/opt.jpg';
import orderFlowShot from '../../assets/of.jpg';

export function Method() {
  return (
    <>
<section className="sec method" id="method">
  <div className="wrap">
    <p className="lead2 rv" style={{ marginBottom: '56px' }}>Medicine taught me to <span className="e">observe, diagnose, decide.</span><br />I do the same with <span className="g">the markets.</span></p>
    <div className="m3">
      <article className="mc rv"><i><svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 26h9l4-12 7 24 5-18 3 6h12" /></svg></i><b>01 &middot; OBSERVE</b><p><strong>Order flow</strong> shows the real buying and selling behind each price move.</p><ul><li>Who is stronger, buyers or sellers</li><li>Where heavy trading happens</li></ul></article>
      <article className="mc rv" style={{ '--d': '.1s' }}><i><svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="21" cy="21" r="12" /><path d="M30 30l12 12" /></svg></i><b>02 &middot; DIAGNOSE</b><p><strong>Options flow</strong> shows where the big players are placing their bets.</p><ul><li>Which price levels matter</li><li>Whether calm or big moves are expected</li></ul></article>
      <article className="mc rv" style={{ '--d': '.2s' }}><i><svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 25l11 11L40 12" /></svg></i><b>03 &middot; DECIDE</b><p><strong>Together.</strong> Use the map to find key levels, then watch the road when price gets there.</p><ul><li>A clear plan before each trade</li><li>Calm, measured decisions</li></ul></article>
    </div>
    <div className="shots">
      <figure className="rv"><div className="fr"><img src={orderFlowShot} alt="An order flow chart with volume markers and price zones" loading="lazy" /></div><figcaption><b>Order flow</b> &middot; the view of the road</figcaption></figure>
      <figure className="rv" style={{ '--d': '.12s' }}><div className="fr"><img src={optionsFlowShot} alt="An options flow chart with key price levels" loading="lazy" /></div><figcaption><b>Options flow</b> &middot; the map of key levels</figcaption></figure>
    </div>
    <p className="gq rv">Go beyond the <em>naked chart.</em></p>
  </div>
</section>


    </>
  );
}
