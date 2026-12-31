import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import Seo from '../components/Seo.jsx';
import FloatingCards from '../components/FloatingCards.jsx';
import { Reveal } from '../components/motion/Reveal.jsx';
import { CONFIG } from '../config.js';

const stats = [['50+', 'Projects delivered'], ['30+', 'Business clients'], ['5', 'Core services'], ['24h', 'Typical first reply']];
const why = [
  ['Tested before it goes live', 'Every build and installation is checked before we hand it over.'],
  ['Clear pricing', 'Scope, timeline and cost are shown before you commit.'],
  ['We are a call away', 'Call or message us if anything goes wrong.'],
];
const steps = [
  ['Discuss', 'We listen to your goals and constraints.'],
  ['Plan', 'You get a scope, a timeline and a clear quote.'],
  ['Build', 'We build or install, with updates along the way.'],
  ['Support', 'We stay on to fix, tune and grow.'],
];

const wrap = 'mx-auto max-w-5xl px-5';

function Section({ title, children }) {
  return (
    <section className={`${wrap} border-t border-black/10 py-20`}>
      <Reveal>
        <h2 className="mb-10 text-2xl sm:text-3xl">{title}</h2>
        {children}
      </Reveal>
    </section>
  );
}

export default function Home() {
  const wa = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Hi CATVORA, I would like to know more about your services.')}`;

  return (
    <>
      <Seo title="Software, Networking and AI Solutions" desc="CATVORA Technology builds software, networks and AI data solutions that help businesses grow faster." />
      <Hero />

      <div className="bg-white">
        <FloatingCards />

        <Section title="Why businesses choose CATVORA">
          <div className="grid gap-10 md:grid-cols-3">
            {why.map(([t, d]) => (
              <div key={t}>
                <h3 className="text-lg">{t}</h3>
                <p className="mt-2 text-ink/60">{d}</p>
              </div>
            ))}
          </div>
        </Section>

        <section className={`${wrap} grid grid-cols-2 gap-8 border-t border-black/10 py-14 md:grid-cols-4`}>
          {stats.map(([n, l]) => (
            <div key={l}>
              <p className="font-display text-4xl text-cobalt">{n}</p>
              <p className="mt-1 text-sm text-ink/60">{l}</p>
            </div>
          ))}
        </section>

        <Section title="How we work">
          <ol className="grid gap-8 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="text-sm text-ink/40">{i + 1}</span>
                <h3 className="mt-1 text-lg">{t}</h3>
                <p className="mt-1 text-ink/60">{d}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="About us">
          <p className="max-w-2xl text-lg text-ink/70">
            We started CATVORA so small and mid-size businesses can get the same quality of software, networks and data tools that large companies use.
          </p>
          <Link to="/about" className="mt-6 inline-block font-semibold text-cobalt underline underline-offset-4">Know more about us</Link>
        </Section>

        <Section title="Tell us what you want to improve">
          <p className="text-ink/60">We usually reply within 24 hours.</p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Link to="/contact" className="btn">Contact us</Link>
            <a href={wa} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">Chat on WhatsApp</a>
          </div>
        </Section>
      </div>
    </>
  );
}