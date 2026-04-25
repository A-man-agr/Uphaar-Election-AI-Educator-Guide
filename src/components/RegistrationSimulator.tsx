import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Target, Lightbulb, ChevronRight, CheckCircle, AlertCircle, Camera } from 'lucide-react';
import { regSteps } from '../data/electionData';

const RegistrationSimulator: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [completed, setCompleted] = useState<Set<number>>(new Set());
  const [epicName, setEpicName] = useState('');
  const [age, setAge] = useState('');
  const [citizen, setCitizen] = useState<boolean | null>(null);
  const [done, setDone] = useState(false);
  const [epicNumber] = useState(`IND${Math.floor(1000000 + Math.random() * 9000000)}`);

  const step = regSteps[current];
  const isLast = current === regSteps.length - 1;
  const isEligible = parseInt(age) >= 18 && citizen === true;
  const step1Valid = age !== '' && citizen !== null && isEligible;

  const handleNext = () => {
    setCompleted(prev => new Set(prev).add(current));
    if (isLast) setDone(true);
    else setCurrent(c => c + 1);
  };

  const canProceed = current === 0 ? step1Valid : true;

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', bounce: 0.35 }}>
        <div className="flag-stripe" style={{ marginBottom: '1.25rem' }} />
        <div className="simulator-grid">
          {/* EPIC Card */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
            <CheckCircle size={36} color="var(--india-green-lt)" />
            <h3 style={{ color: 'var(--india-green-lt)', margin: 0 }}>Registration Successful!</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center' }}>Your EPIC (Voter ID) has been issued.</p>

            {/* The EPIC Card */}
            <div style={{ width: '100%', maxWidth: '300px', background: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 0 40px rgba(255,153,51,0.3)', border: '2px solid rgba(255,153,51,0.4)' }}>
              <div style={{ height: '5px', background: 'linear-gradient(90deg, #FF9933 33.33%, #FFFFFF 33.33%, #FFFFFF 66.66%, #138808 66.66%)' }} />
              <div style={{ padding: '1rem' }}>
                <p style={{ fontSize: '0.65rem', fontWeight: 800, color: '#000080', letterSpacing: '0.06em', textAlign: 'center', margin: '0 0 0.25rem' }}>ELECTION COMMISSION OF INDIA</p>
                <p style={{ fontSize: '0.6rem', color: '#475569', textAlign: 'center', margin: '0 0 1rem' }}>ELECTORS PHOTO IDENTITY CARD</p>
                <div style={{ display: 'flex', gap: '0.875rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '64px', height: '80px', background: '#E2E8F0', borderRadius: '4px', border: '1px solid #CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Camera size={22} color="#94A3B8" />
                  </div>
                  <div>
                    <p style={{ margin: '0 0 0.2rem', fontSize: '0.65rem', color: '#64748B' }}>Name</p>
                    <p style={{ margin: '0 0 0.5rem', fontWeight: 800, fontSize: '0.88rem', color: '#1E293B', textTransform: 'uppercase' }}>{epicName || 'YOUR NAME'}</p>
                    <p style={{ margin: '0 0 0.2rem', fontSize: '0.65rem', color: '#64748B' }}>Age / Sex</p>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: '0.82rem', color: '#1E293B' }}>{age} / M</p>
                  </div>
                </div>
                <div style={{ marginTop: '0.875rem', paddingTop: '0.875rem', borderTop: '1px dashed #CBD5E1', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ margin: '0 0 0.15rem', fontSize: '0.6rem', color: '#64748B' }}>EPIC No.</p>
                    <p style={{ margin: 0, fontWeight: 800, letterSpacing: '0.1em', fontSize: '0.8rem', color: '#000080' }}>{epicNumber}</p>
                  </div>
                  <div style={{ fontSize: '1.4rem' }}>🇮🇳</div>
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="panel-what">
              <h4>📚 What you learned</h4>
              <p style={{ fontSize: '0.83rem' }}>You experienced the complete 5-step voter registration process — from eligibility verification and Form 6 submission, through BLO field verification, to being added to India's Electoral Roll and receiving your EPIC card.</p>
            </div>
            <div className="panel-why">
              <h4>🎯 Why this matters</h4>
              <p style={{ fontSize: '0.83rem' }}>Every step in this process exists to ensure the voter list is accurate, fraud-proof, and inclusive. Without a verified Electoral Roll, free and fair elections are impossible.</p>
            </div>
            <button className="btn btn-primary" onClick={() => { setCurrent(0); setCompleted(new Set()); setDone(false); setAge(''); setCitizen(null); setEpicName(''); }}
              style={{ marginTop: 'auto' }}>
              Start Over
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div style={{ padding: '0.25rem' }}>
      <div className="flag-stripe" style={{ marginBottom: '1rem' }} />
      <h3 style={{ textAlign: 'center', color: 'var(--india-green-lt)', marginBottom: '0.25rem', fontSize: '1rem' }}>📋 Voter Registration — Interactive Walkthrough</h3>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>
        Experience each step of registering to vote in India — and learn why every step exists.
      </p>

      {/* Progress bar */}
      <div style={{ display: 'flex', gap: '3px', marginBottom: '1.25rem' }}>
        {regSteps.map((s, i) => (
          <div key={s.id} style={{ flex: 1, height: '5px', borderRadius: '3px',
            background: completed.has(i) ? 'var(--india-green)' : i === current ? 'var(--saffron)' : 'rgba(255,255,255,0.1)',
            transition: 'background 0.4s', cursor: 'pointer' }}
            onClick={() => setCurrent(i)} title={s.title} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={current} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.28 }}>
          <div className="simulator-grid">

            {/* LEFT: Interactive + What */}
            <div className="glass" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                <span style={{ fontSize: '2rem', lineHeight: 1 }}>{step.emoji}</span>
                <div>
                  <p style={{ margin: 0, fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Step {step.id} of {regSteps.length}</p>
                  <h4 style={{ margin: 0, color: 'var(--india-green-lt)', fontSize: '1rem' }}>{step.title}</h4>
                </div>
              </div>

              {/* Interactive for Step 1 */}
              {current === 0 && (
                <div style={{ background: 'rgba(255,153,51,0.07)', border: '1px solid rgba(255,153,51,0.2)', borderRadius: 'var(--radius-md)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <p style={{ color: 'var(--saffron)', fontWeight: 600, fontSize: '0.82rem', margin: 0 }}>🎮 Try it — Check your eligibility:</p>
                  <div>
                    <label htmlFor="user-age" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Your Age</label>
                    <input id="user-age" type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="Enter your age" aria-required="true" />
                    {age && parseInt(age) < 18 && (
                      <p role="alert" style={{ color: 'var(--color-error)', fontSize: '0.78rem', marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <AlertCircle size={13} /> Must be 18+ to vote.
                      </p>
                    )}
                  </div>
                  <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
                    <legend style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>Are you an Indian citizen?</legend>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button type="button" aria-pressed={citizen === true} onClick={() => setCitizen(true)} style={{ flex: 1, padding: '0.5rem', borderRadius: 'var(--radius-md)', border: `2px solid ${citizen === true ? 'var(--india-green)' : 'rgba(255,255,255,0.1)'}`, background: citizen === true ? 'rgba(19,136,8,0.2)' : 'rgba(255,255,255,0.04)', color: citizen === true ? 'var(--india-green-lt)' : 'var(--text-muted)', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' }}>Yes</button>
                      <button type="button" aria-pressed={citizen === false} onClick={() => setCitizen(false)} style={{ flex: 1, padding: '0.5rem', borderRadius: 'var(--radius-md)', border: `2px solid ${citizen === false ? 'var(--color-error)' : 'rgba(255,255,255,0.1)'}`, background: citizen === false ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.04)', color: citizen === false ? 'var(--color-error)' : 'var(--text-muted)', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' }}>No</button>
                    </div>
                  </fieldset>
                  {age && citizen !== null && (
                    <div style={{ padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-md)', background: isEligible ? 'rgba(19,136,8,0.15)' : 'rgba(239,68,68,0.15)', border: `1px solid ${isEligible ? 'rgba(19,136,8,0.4)' : 'rgba(239,68,68,0.4)'}`, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {isEligible ? <CheckCircle size={15} color="var(--india-green-lt)" /> : <AlertCircle size={15} color="var(--color-error)" />}
                      <span style={{ fontSize: '0.82rem', fontWeight: 600, color: isEligible ? 'var(--india-green-lt)' : 'var(--color-error)' }}>
                        {isEligible ? 'You are eligible to vote in India!' : 'Not eligible to vote.'}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Interactive for Step 2 */}
              {current === 1 && (
                <div style={{ background: 'rgba(255,153,51,0.07)', border: '1px solid rgba(255,153,51,0.2)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
                  <p style={{ color: 'var(--saffron)', fontWeight: 600, fontSize: '0.82rem', marginBottom: '0.5rem' }}>🎮 Try it — Enter your name for Form 6:</p>
                  <input type="text" value={epicName} onChange={e => setEpicName(e.target.value)} placeholder="Your full name" />
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: 0 }}>This name will appear on your EPIC card when you complete registration.</p>
                </div>
              )}

              {/* What's happening panel */}
              <div className="panel-what" style={{ flex: 1 }}>
                <h4><Info size={12} style={{ display: 'inline', marginRight: '0.35rem' }} />What you're doing</h4>
                <p style={{ fontSize: '0.83rem' }}>{step.activity}</p>
              </div>

              {/* Navigation */}
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0} className="btn btn-outline" style={{ flex: 1, padding: '0.5rem', opacity: current === 0 ? 0.35 : 1 }}>
                  <ChevronRight size={15} style={{ transform: 'rotate(180deg)' }} /> Back
                </button>
                <button onClick={handleNext} className="btn btn-secondary" disabled={!canProceed} style={{ flex: 2, padding: '0.5rem', opacity: !canProceed ? 0.4 : 1 }}>
                  {isLast ? '🎉 Generate My Voter ID' : 'Next Step'} <ChevronRight size={15} />
                </button>
              </div>
            </div>

            {/* RIGHT: Why + Fact */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-why">
                <h4><Target size={12} style={{ display: 'inline', marginRight: '0.35rem' }} />Why this step exists</h4>
                <p style={{ fontSize: '0.83rem' }}>{step.purpose}</p>
              </div>
              <div className="panel-fact">
                <h4><Lightbulb size={12} style={{ display: 'inline', marginRight: '0.35rem' }} />Did you know?</h4>
                <p style={{ fontSize: '0.83rem' }}>{step.fact}</p>
              </div>

              {/* Step overview minimap */}
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 'var(--radius-md)', padding: '0.875rem' }}>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>All Steps</p>
                {regSteps.map((s, i) => (
                  <div key={s.id} onClick={() => setCurrent(i)}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.3rem 0.5rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', background: i === current ? 'rgba(255,153,51,0.1)' : 'transparent', marginBottom: '0.2rem', transition: 'background 0.2s' }}>
                    <span style={{ fontSize: '0.75rem', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: completed.has(i) ? 'var(--india-green)' : i === current ? 'var(--saffron)' : 'rgba(255,255,255,0.08)', color: completed.has(i) || i === current ? (completed.has(i) ? 'white' : '#1A0A00') : 'var(--text-muted)', fontWeight: 700, flexShrink: 0 }}>
                      {completed.has(i) ? '✓' : i + 1}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: i === current ? 'var(--saffron)' : completed.has(i) ? 'var(--india-green-lt)' : 'var(--text-muted)', fontWeight: i === current ? 600 : 400 }}>{s.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default RegistrationSimulator;
