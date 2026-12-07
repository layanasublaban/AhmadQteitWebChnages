import { useEffect, useRef, useState } from 'react';
import logoMark from '../../assets/logo-mark.png';
import { clamp } from '../lib/motion';

/** Scroll progress bar + sticky header. Header turns solid after 40px. */
export function Nav() {
  const bar = useRef<HTMLDivElement>(null);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY || 0;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? clamp(y / h, 0, 1) : 0})`;
        setSolid(y > 40);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div className="bar" id="bar" ref={bar}></div>
      <header className={'nav' + (solid ? ' solid' : '')} id="nav">
        <div className="nav-in">
          <a className="brand" href="#top" aria-label="Ahmad Qteit, home">
            <img src={logoMark} alt="" />
            <span>Ahmad Qteit</span>
          </a>
          <nav className="links" aria-label="Main">
            <a href="#method">Method</a>
            <a href="#story">Story</a>
            <a href="#results">Results</a>
            <a href="#community">Community</a>
            <a className="btn btn-gold" href="#apply">Book</a>
          </nav>
        </div>
      </header>
    </>
  );
}
