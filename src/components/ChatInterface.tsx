import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Calendar, FileText, Gamepad2, Sparkles } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
const model = genAI ? genAI.getGenerativeModel({
  model: 'gemini-2.5-flash',
  systemInstruction: "You are Mitra, a friendly, highly knowledgeable expert on the Indian Election Commission rules, Indian constitution, and the voting process. Answer briefly, simply, and engagingly for first-time voters. Use emojis. Keep answers under 3 paragraphs.",
}) : null;

const TimelineSimulator = lazy(() => import('./TimelineSimulator'));
const RegistrationSimulator = lazy(() => import('./RegistrationSimulator'));
const EVMSimulator = lazy(() => import('./EVMSimulator'));

interface Message {
  id: string;
  sender: 'mitra' | 'user';
  text: string;
  type: 'text' | 'timeline-sim' | 'registration-sim' | 'evm-sim';
}

const quickPrompts = [
  { id: 'p1', icon: <Calendar size={15} />, text: 'Election Timeline', action: 'timeline-sim', color: 'var(--saffron)', glow: 'rgba(255,153,51,0.3)' },
  { id: 'p2', icon: <FileText size={15} />, text: 'Voter Registration', action: 'registration-sim', color: 'var(--india-green-lt)', glow: 'rgba(19,136,8,0.3)' },
  { id: 'p3', icon: <Gamepad2 size={15} />, text: 'Voting Booth Simulator', action: 'evm-sim', color: '#6699FF', glow: 'rgba(0,0,128,0.4)' },
];

const mitraReplies: Record<string, { text: string; type: Message['type'] }> = {
  'timeline-sim': { text: "Let's walk through all 8 stages of a real Indian election — one at a time. At each stage I'll explain exactly what's happening and why that stage exists in our democracy.", type: 'timeline-sim' },
  'registration-sim': { text: "Voter registration is where your democratic journey begins! I'll guide you through each step — from eligibility check to receiving your EPIC card — and explain the real-world purpose behind every action.", type: 'registration-sim' },
  'evm-sim': { text: "Time to step inside the polling booth! Experience identity verification, casting your vote on a real EVM, and verifying it through the VVPAT — with full explanations of what and why at every step.", type: 'evm-sim' },
};

const fallbackKeywords = [
  { keywords: ['timeline', 'schedule', 'stages', 'process', 'steps', 'when', 'stages'], action: 'timeline-sim' },
  { keywords: ['register', 'registration', 'epic', 'voter id', 'form 6', 'enroll'], action: 'registration-sim' },
  { keywords: ['vote', 'voting', 'booth', 'evm', 'vvpat', 'ballot', 'polling'], action: 'evm-sim' },
];

/**
 * ChatInterface Component
 * The primary conversational UI powered by Gemini API.
 * Handles user input, AI responses, and dynamic module rendering.
 * @returns {React.JSX.Element} The conversational interface
 */
const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 'msg-0', sender: 'mitra', text: "Namaste! 🙏 I'm Mitra, your Interactive Indian Election Guide. Choose a topic below — I'll walk you through it with live simulations and explain every step clearly.", type: 'text' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = async (text: string, actionType?: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { id: `u-${Date.now()}`, sender: 'user', text, type: 'text' }]);
    setInputValue('');
    setTyping(true);

    if (actionType && mitraReplies[actionType]) {
      // It's a predefined simulator action
      setTimeout(() => {
        setTyping(false);
        setMessages(prev => [...prev, { id: `m-${Date.now()}`, sender: 'mitra', ...mitraReplies[actionType] }]);
      }, 700);
    } else {
      // Call Gemini API for custom questions
      if (!model) {
        setTyping(false);
        setMessages(prev => [...prev, { id: `m-${Date.now()}`, sender: 'mitra', text: "Oops! My AI brain is currently disconnected (API key missing). Please restart your development server!", type: 'text' }]);
        return;
      }
      
      try {
        const result = await model.generateContent(text);
        const responseText = result.response.text();
        setTyping(false);
        setMessages(prev => [...prev, { id: `m-${Date.now()}`, sender: 'mitra', text: responseText, type: 'text' }]);
      } catch (error) {
        console.error("Gemini API Error:", error);
        setTyping(false);
        setMessages(prev => [...prev, { id: `m-${Date.now()}`, sender: 'mitra', text: "I'm having a little trouble connecting right now, but I can still show you the Election Timeline, Voter Registration process, or the Voting Booth simulation! Pick a topic using the buttons below.", type: 'text' }]);
      }
    }
  };

  return (
    <div className="chat-layout">
      {/* ── LEFT SIDEBAR ── */}
      <aside className="chat-sidebar">
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '40px', height: '40px', background: 'var(--grad-saffron)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', boxShadow: 'var(--glow-saffron)', flexShrink: 0 }}>
            🙋🏽‍♂️
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--saffron)', lineHeight: 1.1 }}>Mitra</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Election Guide</div>
          </div>
        </div>

        {/* Flag stripe */}
        <div className="flag-stripe" style={{ marginBottom: '1rem' }} />

        {/* Nav buttons */}
        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Explore Topics</p>
        {quickPrompts.map(p => (
          <button
            key={p.id}
            onClick={() => handleSend(p.text, p.action)}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
              background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(255,255,255,0.07)`,
              color: p.color, fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer',
              transition: 'all var(--t-fast)', textAlign: 'left', width: '100%',
            }}
            onMouseOver={e => { e.currentTarget.style.background = `rgba(255,255,255,0.08)`; e.currentTarget.style.boxShadow = `0 0 20px ${p.glow}`; }}
            onMouseOut={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            {p.icon} {p.text}
          </button>
        ))}

        {/* Bottom info */}
        <div style={{ marginTop: 'auto', padding: '0.75rem', background: 'rgba(255,153,51,0.08)', border: '1px solid rgba(255,153,51,0.2)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--saffron)', fontWeight: 600, marginBottom: '0.25rem' }}>🇮🇳 Indian Elections</p>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>World's largest democracy — 960M+ registered voters</p>
        </div>
      </aside>

      {/* ── MAIN CHAT ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

        {/* Header */}
        <header style={{
          padding: '0.875rem 1.5rem',
          background: 'rgba(17,24,39,0.8)', backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Sparkles size={18} color="var(--saffron)" />
            <span style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '1rem' }}>Interactive Election Assistant</span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span className="badge badge-success">🟢 Live</span>
            <span className="badge badge-saffron">🇮🇳 India Focus</span>
          </div>
        </header>

        {/* Chat history */}
        <div 
          style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}
          role="log"
          aria-live="polite"
          aria-atomic="false"
        >
          <AnimatePresence initial={false}>
            {messages.map(msg => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start', width: '100%' }}
              >
                {msg.sender === 'mitra' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.35rem' }}>
                    <div style={{ width: '22px', height: '22px', background: 'var(--grad-saffron)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>🙋🏽‍♂️</div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--saffron)' }}>Mitra</span>
                  </div>
                )}
                <div className={`msg-bubble ${msg.type === 'text' ? 'text-bubble' : 'sim-bubble'} ${msg.sender === 'user' ? 'user-bubble' : 'mitra-bubble'}`}>
                  <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.6, color: 'inherit', fontWeight: msg.sender === 'user' ? 600 : 400 }}>{msg.text}</p>
                  <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: 'var(--saffron)' }}>Loading Module...</div>}>
                    {msg.type === 'timeline-sim' && <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1rem' }}><TimelineSimulator /></div>}
                    {msg.type === 'registration-sim' && <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1rem' }}><RegistrationSimulator /></div>}
                    {msg.type === 'evm-sim' && <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1rem' }}><EVMSimulator /></div>}
                  </Suspense>
                </div>
              </motion.div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <motion.div key="typing" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '22px', height: '22px', background: 'var(--grad-saffron)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>🙋🏽‍♂️</div>
                <div style={{ background: 'var(--bg-card2)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 'var(--radius-lg)', borderBottomLeftRadius: '4px', padding: '0.6rem 1rem', display: 'flex', gap: '4px', alignItems: 'center' }}>
                  {[0, 1, 2].map(i => (
                    <motion.div key={i} animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }}
                      style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--saffron)' }} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input bar */}
        <div style={{
          padding: '0.875rem 1.5rem', flexShrink: 0,
          background: 'rgba(17,24,39,0.95)', borderTop: '1px solid rgba(255,255,255,0.06)',
          backdropFilter: 'blur(16px)'
        }}>
          <form onSubmit={e => { e.preventDefault(); handleSend(inputValue); }} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <input
              type="text" value={inputValue} onChange={e => setInputValue(e.target.value)}
              placeholder="Ask Mitra about Indian elections…"
              aria-label="Chat input field"
              style={{ flex: 1, padding: '0.75rem 1.25rem', borderRadius: 'var(--radius-full)', fontSize: '0.92rem' }}
              onFocus={e => e.target.style.borderColor = 'var(--saffron)'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
            />
            <button type="submit" disabled={!inputValue.trim()} aria-label="Send message"
              style={{
                width: '44px', height: '44px', borderRadius: '50%', border: 'none',
                background: inputValue.trim() ? 'var(--grad-saffron)' : 'rgba(255,255,255,0.1)',
                color: inputValue.trim() ? '#1A0A00' : 'var(--text-muted)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
                transition: 'all var(--t-fast)', flexShrink: 0,
                boxShadow: inputValue.trim() ? 'var(--glow-saffron)' : 'none'
              }}>
              <Send size={18} style={{ marginLeft: '2px' }} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
