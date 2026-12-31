import { useNavigate } from 'react-router-dom';

// Background pictures in the public folder. Match these names and endings exactly.
const slides = [
  { image: '/hero.jpg', title: <><span className="blue">Software</span> built around your business</>, text: 'Custom web and business software that fits how your team works.', button: 'Our services', to: '/services' },
  { image: '/hero2.jpg', title: <><span className="green">Networks</span> you can rely on</>, text: 'Reliable, secure office and enterprise networks.', button: 'Contact us', to: '/contact' },
  { image: '/slide3.png', title: <>Grow with <span className="orange">AI and data</span></>, text: 'AI data solutions that turn into measurable growth.', button: 'About us', to: '/about' },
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
@media (prefers-reduced-motion: reduce) {
  .hero-track, .hero-dot { animation: none; }
}
`;

export default function Hero() {
  const go = useNavigate();
  // The first slide is repeated at the end so the loop has no jump.
  const loop = [...slides, slides[0]];

  return (
    <section className="px-2 pb-2 pt-[80px] sm:px-3 sm:pb-3">
      <style>{animation}</style>
      <div className="relative h-[calc(100svh-92px)] min-h-[420px] overflow-hidden rounded-2xl bg-ink">
        <div className="hero-track flex h-full w-[400%]">
          {loop.map((s, i) => (
            <div
              key={i}
              aria-hidden={i === 3}
              className="relative flex h-full w-1/4 items-center justify-center overflow-hidden px-5 text-center text-white sm:px-8"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.5), rgba(0,0,0,.5)), url(${s.image})` }}
              />
              <div className="relative max-w-3xl">
                <h1 className="text-3xl font-normal leading-tight sm:text-5xl lg:text-6xl">{s.title}</h1>
                <p className="mt-4 text-base text-white/85 sm:text-xl">{s.text}</p>
                <button
                  type="button"
                  tabIndex={i === 3 ? -1 : 0}
                  onClick={() => go(s.to)}
                  className="btn mt-6 min-h-[44px]"
                >
                  {s.button}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div aria-hidden="true" className="absolute bottom-5 left-1/2 flex -translate-x-1/2">
          {slides.map((_, i) => (
            <span key={i} className="flex h-2 w-7 justify-center">
              <span className="h-2 w-2 rounded-full bg-white/50" />
            </span>
          ))}
          <span className="hero-dot absolute left-0 top-0 h-2 w-7 rounded-full bg-white" />
        </div>
      </div>
    </section>
  );
}