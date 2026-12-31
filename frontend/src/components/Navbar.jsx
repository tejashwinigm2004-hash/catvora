import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/login', label: 'Sign in' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const hamburgerRef = useRef(null);
  const closeRef = useRef(null);
  const panelRef = useRef(null);

  // close after the route changes (including browser back)
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const opener = hamburgerRef.current;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => closeRef.current?.focus(), 50);

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key !== 'Tab') return;
      // keep keyboard focus inside the menu
      const items = panelRef.current.querySelectorAll('a, button');
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = oldOverflow;
      opener?.focus();
    };
  }, [open]);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          CATVORA <span>Technology</span>
        </Link>

        <button
          ref={hamburgerRef}
          type="button"
          className="hamburger"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="overlay-menu"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>

        {/* desktop links */}
        <nav className="nav-links">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* full-screen overlay menu */}
      {createPortal(
        <div
          id="overlay-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`fixed inset-0 z-[100] flex flex-col overflow-y-auto px-6 py-5 text-ink transition-all duration-500 motion-reduce:transition-none ${
            open ? 'visible opacity-100' : 'invisible opacity-0'
          }`}
          style={{ background: 'linear-gradient(160deg, #fff8e7 0%, #ffc7a1 50%, #c9bdf0 100%)' }}
        >
          <button
            ref={closeRef}
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="self-end rounded-lg px-4 py-2 text-3xl hover:bg-black/5"
          >
            ✕
          </button>

          <nav className="m-auto flex flex-col items-center gap-5 py-8">
            {links.map((l, i) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${150 + i * 70}ms` : '0ms' }}
                className={({ isActive }) =>
                  `font-display text-4xl font-semibold transition-all duration-500 motion-reduce:transition-none sm:text-6xl ${
                    open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                  } ${isActive ? 'text-cobalt' : 'hover:text-cobalt'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>,
        document.body,
      )}
    </header>
  );
}