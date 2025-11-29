import React, { useEffect, useRef, useState } from 'react';
import CompanyLogo from '../assets/logo.jpg'; // company logo for the sidebar
import BotLogo from '../assets/logo.png';     // logo used for header and bot avatar

function Avatar({ alt = 'bot', size = 40, src }) {
  const finalSrc = src || BotLogo; // Bot avatar uses BotLogo by default
  return <img className="ft-avatar" src={finalSrc} alt={alt} width={size} height={size} />;
}

function Timestamp({ iso }) {
  try {
    const d = new Date(iso);
    return <span className="ft-ts">{d.toLocaleString()}</span>;
  } catch {
    return <span className="ft-ts">{iso}</span>;
  }
}

export default function FinTrackChatUI() {
  const [messages, setMessages] = useState([
    {
      id: Date.now(),
      from: 'bot',
      text: 'Welcome to FinTrack — ask about investments, taxes, budgeting, or loans. Try: "How should I save for a home down payment in India?"',
      time: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [language, setLanguage] = useState('en');
  const [temperature, setTemperature] = useState(0.2);
  const [modelLabel, setModelLabel] = useState('OpenAI (gpt-3.5-turbo)');
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages]);

  function pushMessage(msg) {
    setMessages(prev => [...prev, { id: Date.now() + Math.random(), ...msg }]);
  }

  async function sendMessage() {
    const trimmed = input.trim();
    if (!trimmed) return;

    pushMessage({ from: 'user', text: trimmed, time: new Date().toISOString() });
    setInput('');
    setIsSending(true);

    // add typing indicator
    pushMessage({ from: 'bot', text: null, typing: true, time: new Date().toISOString() });

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: trimmed, language, temperature })
      });

      // remove typing indicator
      setMessages(prev => prev.filter(m => !m.typing));

      if (!res.ok) {
        const text = await res.text();
        pushMessage({ from: 'bot', text: `Error: ${text || res.statusText}`, time: new Date().toISOString() });
      } else {
        const data = await res.json();
        const replyText = data?.reply ?? 'Sorry — no response from the AI.';
        pushMessage({ from: 'bot', text: replyText, time: new Date().toISOString() });
        if (data?.model) setModelLabel(`${data.model} (via API)`);
      }
    } catch (err) {
      // remove typing indicator
      setMessages(prev => prev.filter(m => !m.typing));
      pushMessage({ from: 'bot', text: `Network error: ${err.message}`, time: new Date().toISOString() });
    } finally {
      setIsSending(false);
    }
  }

  function onKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!isSending) sendMessage();
    }
  }

  function clearChat() {
    setMessages([]);
  }

  return (
    <div className="ft-shell">

      {/* ---------- SIDEBAR (uses company logo) ---------- */}
      <aside className="ft-side">
        <div className="ft-brand">
          <img src={CompanyLogo} alt="Company Logo" className="ft-logo" /> {/* COMPANY LOGO */}
          <div className="ft-brand-sub">Smart Finance Assistant</div>
        </div>

        <div className="ft-features">
          <div className="ft-feat-title">Features</div>
          <ul>
            <li>Smart financial guidance</li>
            <li>AI-powered budgeting & planning</li>
            <li>Audit-friendly logs</li>
            <li>Real-time intelligent responses</li>

          </ul>
        </div>

        <div className="ft-side-footer">
          
          <div className="ft-version">FinTrack • v1</div>
        </div>
      </aside>

      {/* ---------- MAIN AREA (header + chat use BotLogo) ---------- */}
      <main className="ft-main">
        <header className="ft-header">
          <div className="ft-header-left">
            <img src={BotLogo} alt="logo" className="ft-small-logo" /> {/* BOT / APP LOGO */}
            <div>
              <div className="ft-title">FinTrack Chat</div>
              <div className="ft-sub">Ask anything about finance — budgets, taxes, investing, loans...</div>
            </div>
          </div>

          
        </header>

        {/* ---------- CHAT AREA ---------- */}
        <section className="ft-chat-area" role="log" aria-live="polite">
          {messages.length === 0 && (
            <div className="ft-empty">
              <div className="ft-empty-title">No messages yet</div>
              <div className="ft-empty-sub">Ask FinTrack anything about finance — try “What are mutual funds?”</div>
            </div>
          )}

          <div className="ft-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`ft-msg-row ${msg.from === 'user' ? 'ft-msg-right' : 'ft-msg-left'}`}>
                {msg.from === 'bot' && <Avatar alt="FinTrack" src={BotLogo} />} {/* BOT AVATAR uses BotLogo */}
                <div className={`ft-bubble ${msg.from === 'user' ? 'user' : 'bot'}`}>
                  {msg.typing ? (
                    <div className="ft-typing">
                      <span className="dot" />
                      <span className="dot" />
                      <span className="dot" />
                    </div>
                  ) : (
                    <pre className="ft-msg-text">{msg.text}</pre>
                  )}
                  <div className="ft-meta">
                    <Timestamp iso={msg.time} />
                  </div>
                </div>
                {msg.from === 'user' && <Avatar alt="You" src={null} />} {/* USER AVATAR fallback */}
              </div>
            ))}

            <div ref={bottomRef} />
          </div>
        </section>

        {/* ---------- INPUT AREA ---------- */}
        <footer className="ft-footer">
          <textarea
            ref={textareaRef}
            className="ft-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask FinTrack — e.g. 'How should I save for a home down payment?'"
            onKeyDown={onKeyDown}
            rows={1}
            aria-label="Message input"
          />

          <div className="ft-footer-actions">
            <button className="ft-btn ft-btn-clear" onClick={clearChat}>Clear</button>
            <button className="ft-btn ft-btn-send" onClick={sendMessage} disabled={isSending}>
              {isSending ? 'Sending…' : 'Send'}
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
