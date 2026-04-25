import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Target, Lightbulb, ChevronRight } from 'lucide-react';
import { candidates, evmSteps as steps } from '../data/electionData';

const EVMSimulator: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null);
  const [voted, setVoted] = useState(false);
  const [vvpatVisible, setVvpatVisible] = useState(false);
  const [vvpatCountdown, setVvpatCountdown] = useState(7);
  const [done, setDone] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playBeep = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();
    
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(2500, ctx.currentTime); // High pitch typical of EVM
    
    gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.5);
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.5);
  };

  const handleVote = (id: number) => {
    if (voted) return;
    setSelectedCandidate(id);
    setVoted(true);
    playBeep();
    setTimeout(() => {
      setCurrentStep(3); // jump to VVPAT step
      setVvpatVisible(true);
    }, 800);
  };

  // Countdown for VVPAT
  useEffect(() => {
    if (!vvpatVisible) return;
    setVvpatCountdown(7);
    const interval = setInterval(() => {
      setVvpatCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimeout(() => {
            setVvpatVisible(false);
            setDone(true);
          }, 400);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [vvpatVisible]);

  const selected = candidates.find(c => c.id === selectedCandidate);
  const step = steps[currentStep];

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        style={{ padding: '2rem', textAlign: 'center' }}
      >
        <div className="flag-stripe" style={{ marginBottom: '2rem' }} />
        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>✅</div>
        <h2 style={{ color: 'var(--india-green-lt)', marginBottom: '0.5rem' }}>Vote Successfully Cast!</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto 1.5rem' }}>
          You experienced all 4 stages of the Indian polling booth process — identity check, finger inking, EVM voting, and VVPAT verification. You are now an informed voter!
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {['Verified Identity ✓', 'Finger Inked ✓', 'EVM Voted ✓', 'VVPAT Verified ✓'].map(t => (
            <span key={t} className="badge badge-success" style={{ fontSize: '0.85rem', padding: '0.4rem 1rem' }}>{t}</span>
          ))}
        </div>
        <button className="btn btn-primary" onClick={() => { setCurrentStep(0); setSelectedCandidate(null); setVoted(false); setVvpatVisible(false); setDone(false); }}>
          Try Again
        </button>
      </motion.div>
    );
  }

  return (
    <div style={{ padding: '0.5rem' }}>
      <div className="flag-stripe" style={{ marginBottom: '1.25rem' }} />
      <h3 style={{ textAlign: 'center', color: 'var(--saffron)', marginBottom: '0.25rem' }}>🗳️ Voting Booth Simulator</h3>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
        Experience the real polling booth process — step by step.
      </p>

      {/* Step dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.5rem', alignItems: 'center' }}>
        {steps.map((s, i) => (
          <React.Fragment key={s.id}>
            <div className={`step-dot ${i < currentStep || (i === 3 && done) ? 'done' : i === currentStep ? 'active' : 'pending'}`}>
              {i < currentStep ? '✓' : i + 1}
            </div>
            {i < steps.length - 1 && (
              <div style={{ height: '2px', width: '40px', backgroundColor: i < currentStep ? 'var(--india-green)' : 'rgba(255,255,255,0.1)', borderRadius: '2px', transition: 'background 0.5s' }} />
            )}
          </React.Fragment>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3 }}
        >
          {/* ─── STEP 1: Identity Verification ─── */}
          {currentStep === 0 && (
            <div className="simulator-grid">
              {/* Left: Interactive */}
              <div className="glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                <div style={{ fontSize: '4rem' }}>🏛️</div>
                <h3 style={{ color: 'var(--saffron)', textAlign: 'center' }}>Step 1: {step.title}</h3>
                <div style={{ background: 'rgba(255,153,51,0.1)', border: '1px solid rgba(255,153,51,0.3)', borderRadius: 'var(--radius-md)', padding: '1rem', width: '100%', textAlign: 'center' }}>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Presiding Officer says:</p>
                  <p style={{ color: 'var(--text-main)', fontStyle: 'italic', fontWeight: 600 }}>"Please show your Voter ID card for verification."</p>
                </div>
                <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setCurrentStep(1)}>
                  Show My EPIC Card <ChevronRight size={18} />
                </button>
              </div>

              {/* Right: Explanation */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div className="panel-what">
                  <h4><Info size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />What you're doing</h4>
                  <p>{step.what}</p>
                </div>
                <div className="panel-why">
                  <h4><Target size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />Why this step exists</h4>
                  <p>{step.why}</p>
                </div>
                <div className="panel-fact">
                  <h4><Lightbulb size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />Did you know?</h4>
                  <p>{step.fact}</p>
                </div>
              </div>
            </div>
          )}

          {/* ─── STEP 2: Finger Inking ─── */}
          {currentStep === 1 && (
            <div className="simulator-grid">
              <div className="glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                <div style={{ fontSize: '4rem' }}>🖊️</div>
                <h3 style={{ color: 'var(--saffron)', textAlign: 'center' }}>Step 2: {step.title}</h3>
                <div style={{ background: 'rgba(255,153,51,0.1)', border: '1px solid rgba(255,153,51,0.3)', borderRadius: 'var(--radius-md)', padding: '1rem', width: '100%', textAlign: 'center' }}>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Polling Officer says:</p>
                  <p style={{ color: 'var(--text-main)', fontStyle: 'italic', fontWeight: 600 }}>"Extend your left index finger please."</p>
                </div>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #1a1a2e, #16213e)', border: '3px solid rgba(255,153,51,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <span style={{ fontSize: '3rem' }}>👆</span>
                  <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} style={{ position: 'absolute', inset: -6, borderRadius: '50%', border: '2px solid rgba(0,0,128,0.6)' }} />
                </div>
                <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setCurrentStep(2)}>
                  Finger Inked & Signed Register <ChevronRight size={18} />
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div className="panel-what"><h4><Info size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />What you're doing</h4><p>{step.what}</p></div>
                <div className="panel-why"><h4><Target size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />Why this step exists</h4><p>{step.why}</p></div>
                <div className="panel-fact"><h4><Lightbulb size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />Did you know?</h4><p>{step.fact}</p></div>
              </div>
            </div>
          )}

          {/* ─── STEP 3: EVM Voting ─── */}
          {currentStep === 2 && (
            <div className="simulator-grid">
              {/* EVM Machine */}
              <div className="glass" style={{ padding: '1.25rem', background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)' }}>
                <h3 style={{ color: 'var(--saffron)', textAlign: 'center', marginBottom: '1rem', textShadow: '0 2px 10px rgba(255,153,51,0.3)' }}>Step 3: {step.title}</h3>
                {/* EVM Box */}
                <div style={{ background: 'linear-gradient(180deg, #1A2235 0%, #0F172A 100%)', border: '3px solid #334155', borderRadius: '12px', padding: '1rem', boxShadow: 'inset 0 2px 10px rgba(255,255,255,0.05), 0 10px 40px rgba(0,0,0,0.6)' }}>
                  <div style={{ background: '#0F172A', borderBottom: '2px solid #1E293B', borderRadius: '6px 6px 0 0', padding: '0.75rem', marginBottom: '1rem', textAlign: 'center', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)' }}>
                    <p style={{ fontSize: '0.65rem', color: '#94A3B8', letterSpacing: '0.15em', margin: 0, fontWeight: 700 }}>ELECTION COMMISSION OF INDIA</p>
                    <p style={{ fontSize: '0.6rem', color: '#64748B', margin: 0 }}>BALLOT UNIT — EVM Mark III</p>
                  </div>
                  {candidates.map(c => (
                    <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.75rem', marginBottom: '0.5rem', background: selectedCandidate === c.id ? 'linear-gradient(90deg, rgba(255,153,51,0.15), rgba(255,153,51,0.05))' : 'linear-gradient(90deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))', border: `1px solid ${selectedCandidate === c.id ? 'rgba(255,153,51,0.5)' : 'rgba(255,255,255,0.08)'}`, borderRadius: '8px', transition: 'all 0.3s', boxShadow: selectedCandidate === c.id ? 'inset 0 0 15px rgba(255,153,51,0.1)' : 'none' }}>
                      <span style={{ fontSize: '0.85rem', color: '#94A3B8', width: '28px', fontWeight: 600, fontFamily: 'monospace' }}>{c.slNo}</span>
                      <span style={{ fontSize: '1.4rem', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.4))' }}>{c.symbol}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', letterSpacing: '0.02em' }}>{c.name}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{c.party}</div>
                      </div>
                      {/* LED */}
                      <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: selectedCandidate === c.id ? '#EF4444' : '#1E293B', boxShadow: selectedCandidate === c.id ? '0 0 12px #EF4444, inset 0 0 4px rgba(255,255,255,0.5)' : 'inset 0 2px 4px rgba(0,0,0,0.5)', transition: 'all 0.3s', flexShrink: 0, border: '1px solid rgba(0,0,0,0.5)' }} />
                      {/* Blue Button */}
                      <button
                        onClick={() => handleVote(c.id)}
                        disabled={voted}
                        aria-label={`Vote for ${c.name} from ${c.party}`}
                        aria-pressed={selectedCandidate === c.id}
                        style={{ width: '40px', height: '30px', borderRadius: '6px', background: 'linear-gradient(180deg, #3B82F6 0%, #2563EB 100%)', border: 'none', borderBottom: selectedCandidate === c.id ? '0px' : '4px solid #1D4ED8', cursor: voted ? 'not-allowed' : 'pointer', boxShadow: selectedCandidate === c.id ? 'inset 0 4px 8px rgba(0,0,0,0.6)' : '0 2px 4px rgba(0,0,0,0.4)', transform: selectedCandidate === c.id ? 'translateY(4px)' : 'none', transition: 'all 0.1s', flexShrink: 0 }}
                      />
                    </div>
                  ))}
                  {voted && (
                    <div style={{ textAlign: 'center', marginTop: '1rem', padding: '0.5rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '6px' }}>
                      <p style={{ color: '#EF4444', fontWeight: 800, fontSize: '1rem', margin: 0, letterSpacing: '0.1em', animation: 'beep-glow 0.5s ease-in-out infinite' }}>
                        BEEEEP!
                      </p>
                    </div>
                  )}
                </div>
                {!voted && <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>👆 <span style={{ background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>Press the blue button next to your choice</span></p>}
              </div>

              {/* Explanation */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div className="panel-what"><h4><Info size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />What you're doing</h4><p>{step.what}</p></div>
                <div className="panel-why"><h4><Target size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />Why this step exists</h4><p>{step.why}</p></div>
                <div className="panel-fact"><h4><Lightbulb size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />Did you know?</h4><p>{step.fact}</p></div>
              </div>
            </div>
          )}

          {/* ─── STEP 4: VVPAT ─── */}
          {currentStep === 3 && (
            <div className="simulator-grid">
              {/* VVPAT Machine */}
              <div className="glass" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                <h3 style={{ color: 'var(--saffron)', textAlign: 'center' }}>Step 4: {step.title}</h3>

                <div style={{ background: '#1A2235', border: '3px solid #334155', borderRadius: '12px', padding: '1rem', width: '100%', maxWidth: '280px', textAlign: 'center' }}>
                  <p style={{ fontSize: '0.65rem', color: '#64748B', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>VVPAT — PAPER AUDIT TRAIL</p>
                  {/* VVPAT window */}
                  <div style={{ width: '100%', height: '180px', background: '#0F172A', border: '4px solid #334155', borderRadius: '6px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {/* Glass tint */}
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(59,130,246,0.08) 0%, transparent 60%)', pointerEvents: 'none', zIndex: 2 }} />
                    <AnimatePresence>
                      {vvpatVisible && selected && (
                        <motion.div
                          initial={{ y: -160 }} animate={{ y: 0 }} exit={{ y: 200, opacity: 0 }}
                          transition={{ duration: 1, exit: { duration: 0.6 } }}
                          style={{ position: 'relative', zIndex: 1, background: 'white', width: '80%', borderRadius: '4px', padding: '0.75rem', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
                        >
                          <div style={{ color: '#1E293B', fontSize: '0.68rem', fontFamily: 'monospace', borderBottom: '1px dashed #CBD5E1', paddingBottom: '0.4rem', marginBottom: '0.4rem', fontWeight: 700, textAlign: 'center' }}>ELECTION COMMISSION OF INDIA</div>
                          <div style={{ fontSize: '2rem', textAlign: 'center' }}>{selected.symbol}</div>
                          <div style={{ color: '#1E293B', fontWeight: 700, fontSize: '0.82rem', textAlign: 'center' }}>{selected.name}</div>
                          <div style={{ color: '#64748B', fontSize: '0.7rem', textAlign: 'center' }}>{selected.party}</div>
                          <div style={{ color: '#94A3B8', fontSize: '0.65rem', textAlign: 'center', marginTop: '0.4rem', fontFamily: 'monospace' }}>Sl. No: {selected.slNo}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {!vvpatVisible && !done && (
                      <p style={{ color: '#334155', fontSize: '0.8rem' }}>Awaiting vote...</p>
                    )}
                  </div>
                  {/* Countdown */}
                  {vvpatVisible && (
                    <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                      <div style={{ width: `${(vvpatCountdown / 7) * 100}%`, height: '4px', background: 'var(--saffron)', borderRadius: '2px', transition: 'width 1s linear', minWidth: '4px' }} />
                      <span style={{ color: 'var(--saffron)', fontWeight: 700, fontSize: '1rem' }}>{vvpatCountdown}s</span>
                    </div>
                  )}
                  {vvpatVisible && (
                    <p style={{ color: 'var(--india-green-lt)', fontSize: '0.78rem', marginTop: '0.5rem' }}>
                      ✅ Verify your choice is correct!
                    </p>
                  )}
                </div>
              </div>
              {/* Explanation */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div className="panel-what"><h4><Info size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />What you're doing</h4><p>{step.what}</p></div>
                <div className="panel-why"><h4><Target size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />Why this step exists</h4><p>{step.why}</p></div>
                <div className="panel-fact"><h4><Lightbulb size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />Did you know?</h4><p>{step.fact}</p></div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default EVMSimulator;
