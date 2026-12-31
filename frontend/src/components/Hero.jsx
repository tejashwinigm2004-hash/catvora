import { useNavigate } from 'react-router-dom';

// Background picture: public/hero.jpg and public/hero2.jpg
const slides = [
  { image: '/hero.jpg', bg: 'linear-gradient(135deg, #0b1f3a, #0066b8)', title: 'Software built around your business', text: 'Custom web and business software that fits how your team works.', button: 'Our services', to: '/services' },
  { image: '/hero2.jpg', bg: 'linear-gradient(135deg, #111827, #0e7490)', title: 'Networks you can rely on', text: 'Reliable, secure office and enterprise networks.', button: 'Contact us', to: '/contact' },
  { image: '/hero.jpg', bg: 'linear-gradient(135deg, #1f1a3d, #9a4d00)', title: 'Grow with AI and data', text: 'AI data solutions that turn into measurable growth.', button: 'About us', to: '/about' },
];

// Each slide stays about 4 seconds, then moves left in 1 second. Total loop: 15s.
const animation = `
@keyframes hero-slide {
  0%, 26.67% { transform: translateX(0); }
  33.33%, 60% { transform: translateX(-25%); }
  66.67%, 93.33% { transform: translateX(-50%); }
  100% { transform: translateX(-75%); }
}
@keyframes hero-dot {
  0%, 26.67% { transform: translateX(0); }
  33.33%, 60% { transform: translateX(100%); }
  66.67%, 93.33% { transform: translateX(200%); }
  100% { transform: translateX(0); }
}
.hero-track { animation: hero-slide 15s ease-in-out infinite; }
.hero-dot { animation: hero-dot 15s ease-in-out infinite; }
@keyframes hero-zoom {
  from { transform: scale(1); }
  to { transform: scale(1.15) translate(-2%, -2%); }
}
.hero-image { animation: hero-zoom 8s ease-in-out infinite alternate; }
`;

// Names in the scrolling strip. Change these to your own.
const names = ['Software', 'Networking', 'AI', 'Data', 'Cloud', 'Security'];

const extraAnimation = `
@keyframes orb { 50% { transform: translate(30px, -40px) scale(1.1); } }
@keyframes move-left { to { transform: translateX(-50%); } }
.orb { animation: orb 9s ease-in-out infinite; }
.marquee { animation: move-left 20s linear infinite; }
.wave { animation: move-left 12s linear infinite; }
`;

const wave = 'M0 60 Q180 0 360 60 T720 60 T1080 60 T1440 60 T1800 60 T2160 60 T2520 60 T2880 60 V120 H0 Z';

function Decorations() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-white">
      <style>{extraAnimation}</style>

      {/* Floating orbs */}
      <span className="orb absolute left-[8%] top-[15%] h-40 w-40 rounded-full bg-sky-400/30 blur-2xl" />
      <span className="orb absolute right-[20%] top-[55%] h-56 w-56 rounded-full bg-orange-400/25 blur-3xl" style={{ animationDelay: '-3s' }} />
      <span className="orb absolute left-[40%] top-[8%] h-24 w-24 rounded-full bg-white/20 blur-xl" style={{ animationDelay: '-6s' }} />

      {/* Layered waves */}
      {[['opacity-10', '12s', 'h-28'], ['opacity-20', '8s', 'h-20']].map(([o, speed, h]) => (
        <svg key={speed} viewBox="0 0 2880 120" preserveAspectRatio="none" className={`wave absolute bottom-0 left-0 w-[200%] fill-white ${o} ${h}`} style={{ animationDuration: speed }}>
          <path d={wave} />
        </svg>
      ))}

      {/* Marquee */}
      <div className="absolute inset-x-0 bottom-12 overflow-hidden">
        <div className="marquee flex w-max">
          {[...names, ...names, ...names, ...names].map((n, i) => (
            <span key={i} className="mx-8 text-lg font-semibold uppercase tracking-widest text-white/70">{n}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const go = useNavigate();
  // The first slide is repeated at the end so the loop has no jump.
  const loop = [...slides, slides[0]];

  return (
    <section className="px-3 pb-3 pt-[80px]">
      <style>{animation}</style>
      <div className="relative h-[calc(100svh-92px)] min-h-[520px] overflow-hidden rounded-[2rem] bg-ink">
        <div className="hero-track flex h-full w-[400%]">
          {loop.map((s, i) => (
            <div
              key={i}
              aria-hidden={i === 3}
              className="relative flex h-full w-1/4 overflow-hidden items-center justify-center px-8 text-center text-white"
            >
              <div
                className="hero-image absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: s.image ? `linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.45)), url(${s.image})` : s.bg }}
              />
              <div className="relative max-w-3xl">
                <h1 className="text-4xl font-semibold sm:text-6xl">{s.title}</h1>
                <p className="mt-5 text-lg text-white/85 sm:text-xl">{s.text}</p>
                <button onClick={() => go(s.to)} className="btn mt-8">{s.button}</button>
              </div>
            </div>
          ))}
        </div>

        <Decorations />

        {/* Dots: the long white one moves with the slides */}
        <div aria-hidden="true" className="absolute bottom-5 left-1/2 flex -translate-x-1/2">
          {slides.map((_, i) => (
            <span key={i} className="flex h-2.5 w-8 justify-center">
              <span className="h-2.5 w-2.5 rounded-full bg-white/50" />
            </span>
          ))}
          <span className="hero-dot absolute left-0 top-0 h-2.5 w-8 rounded-full bg-white" />
        </div>
      </div>
    </section>
  );
}