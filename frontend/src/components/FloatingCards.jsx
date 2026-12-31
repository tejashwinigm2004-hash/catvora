import { Link } from 'react-router-dom';
import GlassShatter from './GlassShatter.jsx';

const cards = [
  { title: 'AI Agent Development', text: 'Custom AI agents that handle tasks, answer customers and automate your work.' },
  { title: 'AI Solutions', text: 'AI tools built around your data and your business goals.' },
  { title: 'AI Implementation', text: 'We set up AI inside your existing systems and teams, end to end.' },
  { title: 'Our Products', text: 'Explore what CATVORA has built.', link: '/products' },
];

export default function FloatingCards() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-20">
      <h2 className="mb-10 text-2xl sm:text-3xl">Power your business with AI</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <GlassShatter key={c.title} className="flex h-full flex-col rounded-lg bg-slate-100 p-6">
            <h3 className="text-lg">{c.title}</h3>
            <p className="mb-6 mt-2 text-sm text-ink/60">{c.text}</p>
            {c.link ? (
              <Link to={c.link} className="mt-auto self-start text-sm font-semibold text-cobalt underline underline-offset-4">
                View products
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('open-booking'))}
                className="mt-auto self-start text-sm font-semibold text-cobalt underline underline-offset-4"
              >
                Book a call
              </button>
            )}
          </GlassShatter>
        ))}
      </div>
    </section>
  );
}