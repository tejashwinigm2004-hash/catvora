import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi';

// local server while you run `npm run dev`; VITE_API_URL in the deployed build
const API = import.meta.env.DEV
  ? 'http://localhost:5000/api'
  : import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const GREETING = "Hi! I'm the CATVORA assistant. Tell me what you'd like to build or improve, and I'll help you get started.";
const STARTERS = ['I need a website or app', 'AI agent for my business', 'I want to implement AI'];

// the conversation is saved in the browser, so it survives closing the chat or refreshing
const STORE = 'catvora-chat';
const fresh = () => [{ role: 'assistant', content: GREETING }];
const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE));
    if (Array.isArray(saved) && saved.length) return saved;
  } catch {}
  return fresh();
};

export default function ChatWidget() {
  const go = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(load);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, open]);

  useEffect(() => {
    try { localStorage.setItem(STORE, JSON.stringify(messages.slice(-30))); } catch {}
  }, [messages]);

  const send = async (text) => {
    const content = (text ?? input).trim();
    if (!content || loading) return;
    const next = [...messages, { role: 'user', content }];
    setMessages(next);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch(`${API}/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json().catch(() => ({}));
      const reply = res.ok
        ? data.reply
        : data.message || `Server error (${res.status}) at ${API}/ai/chat`;
      setMessages([...next, { role: 'assistant', content: reply }]);
    } catch (e) {
      console.error('Chat error:', e);
      setMessages([
        ...next,
        { role: 'assistant', content: `Cannot reach the server at ${API}. Is the backend running?` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-20 left-5 z-30 md:bottom-5">
      {open && (
        <div
          role="dialog"
          aria-label="Chat with CATVORA assistant"
          className="mb-3 flex h-[28rem] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-lg border border-black/10 bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between bg-accent px-4 py-3 text-ink">
            <div>
              <p className="font-semibold">CATVORA Assistant</p>
              <p className="text-xs text-ink/70">Ask us anything about your project</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMessages(fresh())}
                className="text-xs font-semibold underline"
              >
                New chat
              </button>
              <button onClick={() => setOpen(false)} aria-label="Close chat"><FiX size={20} /></button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-paper p-4">
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <p
                  className={`max-w-[85%] whitespace-pre-wrap rounded-lg px-3 py-2 text-sm ${
                    m.role === 'user' ? 'bg-ink text-white' : 'bg-white text-ink shadow-sm'
                  }`}
                >
                  {m.content}
                </p>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-full border border-ink/15 bg-white px-3 py-1 text-xs font-semibold hover:bg-paper"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {loading && <p className="text-sm text-ink/60">Typing…</p>}
            <div ref={endRef} />
          </div>

          <div className="border-t border-black/10 bg-white p-3">
            <div className="flex gap-2">
              <input
                className="field !py-2 text-sm"
                placeholder="Type your message…"
                value={input}
                maxLength={500}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
              />
              <button
                onClick={() => send()}
                disabled={loading}
                aria-label="Send"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-ink disabled:opacity-50"
              >
                <FiSend size={18} />
              </button>
            </div>
            <button
              onClick={() => {
                if (pathname === '/') window.dispatchEvent(new Event('open-booking'));
                else go('/contact');
              }}
              className="mt-2 w-full text-center text-xs font-semibold text-cobalt hover:underline"
            >
              Prefer to talk? Book a call
            </button>
          </div>
        </div>
      )}

      <button onClick={() => setOpen((o) => !o)} className="btn shadow-lg" aria-label="Open chat">
        <FiMessageCircle /> {open ? 'Close' : 'Chat with us'}
      </button>
    </div>
  );
}