import logoFull from '../../assets/logo-full.png';

export function Footer() {
  return (
    <>
<footer className="foot">
  <div className="wrap">
    <div className="fgrid">
      <img src={logoFull} alt="Ahmad Qteit" />
      <nav className="fl" aria-label="Footer">
        <a href="#method">Method</a><a href="#story">Story</a><a href="#results">Results</a><a href="#community">Community</a><a href="#apply">Book</a>
        <a href="https://instagram.com/[HANDLE]">Instagram</a><a href="https://youtube.com/@[HANDLE]">YouTube</a>
      </nav>
    </div>
    <div className="legal">
      <p>For education only. Not financial advice. Trading carries a real risk of loss.</p>
      <p>Results shown are from a simulated account and do not guarantee future results.</p>
      <p>© 2026 Ahmad Qteit. All rights reserved.</p>
    </div>
  </div>
</footer>
    </>
  );
}
