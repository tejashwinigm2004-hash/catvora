import { Link } from 'react-router-dom';
import GlassShatter from './GlassShatter.jsx';

const cards = [
  { icon: '🤖', title: 'AI Agent Development', text: 'Custom AI agents that handle tasks, answer customers and automate your work.' },
  { icon: '🧠', title: 'AI Solutions', text: 'AI tools built around your data and your business goals.' },
  { icon: '⚙️', title: 'AI Implementation', text: 'We set up AI inside your existing systems and teams, end to end.' },
  { icon: '🚀', title: 'Our Products', text: 'Explore what CATVORA has built.', link: '/products' },
];

export default function FloatingCards() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="mb-10 text-center text-3xl">Power your business with AI</h2>
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => {
          const inner = (
            <GlassShatter className="float-card h-full" style={{ animationDelay: `${i * 0.4}s` }}>
              <div className="text-4xl">{c.icon}</div>
              <h3 className="mb-1 mt-3 text-lg">{c.title}</h3>
              <p className="text-sm text-ink/70">{c.text}</p>
              {c.link ? (
                <span className="mt-4 inline-block text-sm font-semibold text-cobalt">View products →</span>
              ) : (
                <button
                  onClick={() => window.dispatchEvent(new Event('open-booking'))}
                  className="btn mt-4 !px-5 !py-2 text-sm"
                >
                  Book a call
                </button>
              )}
            </GlassShatter>
          );
          return c.link ? (
            <Link key={c.title} to={c.link} className="block">{inner}</Link>
          ) : (
            <div key={c.title}>{inner}</div>
          );
        })}
      </div>
    </section>
  );
}