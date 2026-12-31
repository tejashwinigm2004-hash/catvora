import { useNavigate } from 'react-router-dom';
import { FiActivity, FiEye, FiFileText, FiShield, FiArrowRight, FiCheck, FiX, FiBell } from 'react-icons/fi';
import Seo from '../components/Seo.jsx';
import { Reveal, Stagger } from '../components/motion/Reveal.jsx';

// TODO: CATVORA to confirm every line on this page before launch, especially the privacy wording.
const capabilities = [
  [FiActivity, 'Agent activity record', 'Records what each AI agent does: the model it used, the tools it called and how many tokens it used.'],
  [FiEye, 'Sensitive-data pattern counts', 'Detects and counts possible Aadhaar, PAN and UPI data patterns in agent activity, without retaining the actual numbers.'],
  [FiFileText, 'Audit evidence export', 'Generates exportable audit evidence you can share with auditors, security teams and leadership.'],
  [FiShield, 'Visibility and trust', 'One place to see what your AI agents are doing, so you can explain and stand behind their work.'],
];

const recorded = ['Which model an agent used', 'Which tools an agent called', 'Token usage', 'Counts of possible Aadhaar, PAN and UPI patterns'];
const notKept = ['The actual Aadhaar, PAN or UPI numbers'];

const arch = [
  ['Your AI agents', ['Agent activity', 'Model calls', 'Tool calls']],
  ['VEYRANTA trust layer', ['Records activity', 'Detects patterns', 'Numbers not retained']],
  ['Evidence', ['Activity log', 'Pattern counts', 'Token usage']],
  ['What you get', ['Exportable audit evidence', 'Visibility for your team']],
];

const who = [
  ['Teams starting with AI agents', 'Know what your agents do from day one, before it becomes a problem.'],
  ['Security and risk teams', 'Get a clear record and pattern counts to review, without holding the sensitive numbers.'],
  ['Regulated and growing businesses', 'Show evidence of how AI agents are used when someone asks.'],
];

const faqs = [
  ['Does VEYRANTA store Aadhaar, PAN or UPI numbers?', 'No. It detects and counts possible patterns and does not retain the actual numbers.'],
  ['Is the audit evidence a compliance certificate?', 'No. It is evidence that supports your own review and compliance work. It does not certify compliance by itself.'],
  ['Which AI agents does it work with?', 'Tell us about your setup and we will confirm compatibility in a short call.'],
  ['Is Version 2 available?', 'Not yet. Version 2 is coming soon. Tell us what you need and we will let you know when it is ready.'],
  ['How can I try it?', 'Request a demo and we will walk you through Version 1 with your use case in mind.'],
];

const Eyebrow = ({ children }) => (
  <p className="text-sm font-semibold uppercase tracking-wider text-ink/60">{children}</p>
);

// All animations on this page live here. They stop for visitors who prefer reduced motion.
const Styles = () => (
  <style>{`
    .soon{position:relative;overflow:hidden}
    .soon::after{content:"";position:absolute;inset:0;pointer-events:none;transform:translateX(-120%);
      background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.45) 50%,transparent 70%);
      animation:soon-shine 2.6s ease-in-out infinite}
    @keyframes soon-shine{to{transform:translateX(120%)}}
    .soon-dot{animation:soon-dot 1.2s ease-in-out infinite}
    @keyframes soon-dot{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-2px)}}

    .notify{position:relative;overflow:hidden;animation:notify-ring 2.2s ease-out infinite}
    @keyframes notify-ring{0%{box-shadow:0 0 0 0 rgba(233,165,124,.75)}70%{box-shadow:0 0 0 16px rgba(233,165,124,0)}100%{box-shadow:0 0 0 0 rgba(233,165,124,0)}}
    .notify::after{content:"";position:absolute;inset:0;pointer-events:none;transform:translateX(-130%);
      background:linear-gradient(100deg,transparent 35%,rgba(255,255,255,.7) 50%,transparent 65%);
      animation:soon-shine 3s ease-in-out infinite}
    .notify-bell{display:inline-block;transform-origin:50% 0;animation:notify-bell 3s ease-in-out infinite}
    @keyframes notify-bell{0%,55%,100%{transform:rotate(0)}6%{transform:rotate(16deg)}12%{transform:rotate(-14deg)}18%{transform:rotate(11deg)}24%{transform:rotate(-9deg)}30%{transform:rotate(5deg)}36%{transform:rotate(-3deg)}}

    @media (prefers-reduced-motion:reduce){
      .soon::after,.soon-dot,.notify,.notify::after,.notify-bell{animation:none}
      .soon-dot{opacity:1}
    }
  `}</style>
);

// "Coming soon" badge: navy pill with a sweeping light streak and three bouncing dots.
const SoonBadge = ({ children }) => (
  <span className="soon inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-white">
    <span className="relative">{children}</span>
    <span aria-hidden className="relative inline-flex gap-0.5">
      {[0, 1, 2].map((i) => <span key={i} className="soon-dot h-1 w-1 rounded-full bg-white" style={{ animationDelay: `${i * 0.2}s` }} />)}
    </span>
  </span>
);

export default function Products() {
  const go = useNavigate();
  const wrap = 'mx-auto max-w-6xl px-5';
  const demo = () => go(`/contact?service=${encodeURIComponent('VEYRANTA')}&note=${encodeURIComponent('I would like a demo of VEYRANTA Version 1.')}`);
  const notify = () => go(`/contact?service=${encodeURIComponent('VEYRANTA Version 2')}&note=${encodeURIComponent('Please let me know when VEYRANTA Version 2 is available.')}`);

  return (
    <div className="pt-[68px]">
      <Styles />
      <Seo title="Products" desc="VEYRANTA by CATVORA Technology records AI agent activity, counts sensitive-data patterns without keeping the numbers, and exports audit evidence." />

      {/* Page intro + VEYRANTA hero */}
      <section className="bg-mist py-16 md:py-24">
        <div className={wrap}>
          <Reveal>
            <Eyebrow>Our products</Eyebrow>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-pline bg-peach px-3 py-1.5 text-xs font-semibold">Version 1 · Available now</span>
              <SoonBadge>Version 2 · Coming soon</SoonBadge>
            </div>
            <h1 className="mt-4 text-5xl sm:text-6xl">VEYRANTA</h1>
            <p className="mt-2 text-2xl text-ink/70">The AI Agent Trust Layer, by CATVORA Technology</p>
            <p className="mt-5 max-w-2xl text-lg text-ink/75">
              See what your AI agents are doing. VEYRANTA records their activity, counts possible sensitive-data patterns without keeping the actual numbers, and produces audit evidence you can export.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="btn" onClick={demo}>Request a demo</button>
              <button className="btn-ghost" onClick={() => window.dispatchEvent(new Event('open-booking'))}>Book a call</button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-paper py-20">
        <div className={wrap}>
          <Reveal><Eyebrow>What it does</Eyebrow><h2 className="mt-2 max-w-2xl text-3xl sm:text-4xl">Four things VEYRANTA gives your team</h2></Reveal>
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2" gap={0.1}>
            {capabilities.map(([Icon, t, d]) => (
              <div key={t} className="flex">
                <div className="w-full rounded-lg bg-leaf p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-peach"><Icon size={22} /></span>
                  <h3 className="mt-4 text-xl">{t}</h3>
                  <p className="mt-2 text-ink/70">{d}</p>
                </div>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Architecture */}
      <section className="bg-mist py-20">
        <div className={wrap}>
          <Reveal><Eyebrow>How it fits in</Eyebrow><h2 className="mt-2 max-w-2xl text-3xl sm:text-4xl">Where VEYRANTA sits between your agents and your evidence</h2></Reveal>
          <Reveal delay={0.1}>
            <figure className="mt-10 rounded-lg bg-white p-6">
              <figcaption className="sr-only">Architecture diagram</figcaption>
              <div className="flex flex-col items-stretch gap-3 lg:flex-row">
                {arch.map(([title, items], i) => (
                  <div key={title} className="flex flex-1 flex-col items-center gap-3 lg:flex-row">
                    <div className={`w-full flex-1 self-stretch rounded-lg p-4 ${i === 1 ? 'border border-pline bg-peach' : 'bg-leaf'}`}>
                      <p className="text-xs font-semibold uppercase tracking-wide text-ink/60">{title}</p>
                      <ul className="mt-3 space-y-2">
                        {items.map((x) => <li key={x} className="rounded-lg border border-ink/10 bg-white px-3 py-2 text-sm font-medium">{x}</li>)}
                      </ul>
                    </div>
                    {i < arch.length - 1 && (
                      <span aria-hidden className="grid h-9 w-9 shrink-0 rotate-90 place-items-center rounded-full border border-pline bg-peach lg:rotate-0"><FiArrowRight /></span>
                    )}
                  </div>
                ))}
              </div>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Privacy */}
      <section className="bg-paper py-20">
        <div className={wrap}>
          <Reveal><Eyebrow>Privacy-conscious by design</Eyebrow><h2 className="mt-2 max-w-2xl text-3xl sm:text-4xl">What is recorded, and what is not kept</h2></Reveal>
          <Stagger className="mt-10 grid gap-5 md:grid-cols-2" gap={0.1}>
            <div className="flex"><div className="w-full rounded-lg bg-leaf p-6">
              <h3 className="text-xl">Recorded</h3>
              <ul className="mt-4 space-y-3">{recorded.map((x) => <li key={x} className="flex gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-peach"><FiCheck size={14} /></span>{x}</li>)}</ul>
            </div></div>
            <div className="flex"><div className="w-full rounded-lg bg-leaf p-6">
              <h3 className="text-xl">Not kept</h3>
              <ul className="mt-4 space-y-3">{notKept.map((x) => <li key={x} className="flex gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white"><FiX size={14} /></span>{x}</li>)}</ul>
              <p className="mt-4 text-sm text-ink/60">Pattern detection finds possible matches, so counts are indicators for review, not proof.</p>
            </div></div>
          </Stagger>
        </div>
      </section>

      {/* Who it is for */}
      <section className="bg-mist py-20">
        <div className={wrap}>
          <Reveal><Eyebrow>Who it is for</Eyebrow><h2 className="mt-2 max-w-2xl text-3xl sm:text-4xl">Built for teams that run AI agents</h2></Reveal>
          <Stagger className="mt-10 grid gap-8 md:grid-cols-3" gap={0.12}>
            {who.map(([t, d]) => (
              <div key={t}><div className="border-t-2 border-ink pt-4"><h3 className="text-xl">{t}</h3><p className="mt-2 text-ink/70">{d}</p></div></div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Version 2 */}
      <section className="bg-paper py-20">
        <div className={wrap}>
          <Reveal>
            <div className="rounded-lg bg-leaf p-8 md:p-12">
              <SoonBadge>Coming soon</SoonBadge>
              <h2 className="mt-4 text-3xl sm:text-4xl">VEYRANTA Version 2</h2>
              <p className="mt-3 max-w-2xl text-lg text-ink/70">
                Version 2 is on the way. Tell us what you need from it and we will let you know as soon as it is ready.
              </p>
              <button className="btn notify mt-6" onClick={notify}>
                <FiBell className="notify-bell" aria-hidden /> Notify me about Version 2
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-20">
        <div className="mx-auto max-w-3xl px-5">
          <Reveal><h2 className="text-3xl sm:text-4xl">Questions</h2></Reveal>
          {faqs.map(([q, a]) => (
            <details key={q} className="border-b border-ink/15 py-4">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-2 text-ink/70">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-paper px-5 py-20 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-3xl sm:text-4xl">Want to see VEYRANTA with your own agents?</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">Request a demo and we will show you Version 1 with your use case in mind.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button className="btn" onClick={demo}>Request a demo</button>
            <button className="btn-ghost" onClick={() => go('/contact')}>Contact us</button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}