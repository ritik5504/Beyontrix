import { useEffect, useState } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`} id="top">
      <a className="logo" href="#top">Jaipur<span>48h</span></a>
      <nav aria-label="Main">
        <a href="#highlights">Highlights</a>
        <a href="#tip">Tip</a>
      </nav>
    </header>
  );
}
