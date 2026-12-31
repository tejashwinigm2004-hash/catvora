import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';

const links = [
  ['Home', '/'],
  ['Services', '/services'],
  ['Products', '/products'],
  ['About us', '/about'],
  ['Contact us', '/contact'],
];

export default function OverlayMenu() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const openRef = useRef(null);
  const closeRef = useRef(null);
  const panelRef = useRef(null);

  // close after the route changes
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const opener = openRef.current;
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
    <>
      <button
        ref={openRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="overlay-menu"
        className="rounded-lg px-4 py-2 font-semibold hover:bg-black/5"
      >
        Menu
      </button>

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
            onClick={() => setOpen(false)}
            className="self-end rounded-lg px-4 py-2 font-semibold hover:bg-black/5"
          >
            Close
          </button>

          <nav className="m-auto flex flex-col items-center gap-4 py-8">
            {links.map(([label, to], i) => (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                aria-current={pathname === to ? 'page' : undefined}
                style={{ transitionDelay: open ? `${150 + i * 70}ms` : '0ms' }}
                className={`font-display text-4xl font-semibold transition-all duration-500 hover:text-cobalt motion-reduce:transition-none sm:text-6xl ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                } ${pathname === to ? 'text-cobalt' : ''}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>,
        document.body,
      )}
    </>
  );
}