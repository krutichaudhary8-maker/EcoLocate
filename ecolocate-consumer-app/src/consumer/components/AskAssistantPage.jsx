import { useState } from 'react';
import { askAssistant } from '../api/api.js';

const INITIAL_MESSAGE = {
  role: 'assistant',
  text: "Hi! I'm EcoLocate's e-waste assistant. Ask me anything about recycling batteries, phones, laptops, or other electronics.",
};

export default function AskAssistantPage() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSend(e) {
    e.preventDefault();
    const question = input.trim();
    if (!question || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: question }]);
    setInput('');
    setLoading(true);
    setError('');

    try {
      const { answer, sources } = await askAssistant(question);
      setMessages((prev) => [...prev, { role: 'assistant', text: answer, sources }]);
    } catch (err) {
      setError(err.message || 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setMessages([INITIAL_MESSAGE]);
    setError('');
  }

  return (
    <div className="assistant-page">
      <header className="hero">
        <p className="hero__eyebrow">EcoLocate</p>
        <h1 className="hero__title">Ask the e-waste assistant</h1>
        <p className="hero__sub">
          Get quick answers on how and where to responsibly recycle your electronics.
        </p>
      </header>

      <main className="assistant-chat">
        <div className="assistant-chat__toolbar">
          <button
            type="button"
            className="link-btn assistant-chat__clear"
            onClick={handleClear}
            disabled={messages.length <= 1}
          >
            Clear chat
          </button>
        </div>

        <div className="assistant-chat__log">
          {messages.map((m, i) => (
            <div key={i} className={`assistant-msg assistant-msg--${m.role}`}>
              <p>{m.text}</p>
              {m.sources && m.sources.length > 0 && (
                <p className="assistant-msg__sources">Sources: {m.sources.join(', ')}</p>
              )}
            </div>
          ))}
          {loading && (
            <div className="assistant-msg assistant-msg--assistant assistant-msg--typing">
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
            </div>
          )}
        </div>

        {error && <p className="state-msg state-msg--error">{error}</p>}

        <form className="assistant-chat__form" onSubmit={handleSend}>
          <input
            type="text"
            placeholder="e.g. Where can I recycle a broken phone screen?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button className="link-btn link-btn--primary" type="submit" disabled={loading}>
            Send
          </button>
        </form>
      </main>
    </div>
  );
}