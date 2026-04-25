import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Target, Lightbulb, ChevronRight, ChevronLeft } from 'lucide-react';
import { timelineSteps } from '../data/electionData';

const TimelineSimulator: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [completed, setCompleted] = useState<Set<number>>(new Set());

  const step = timelineSteps[current];
  const isLast = current === timelineSteps.length - 1;

  const handleNext = () => {
    setCompleted(prev => new Set(prev).add(current));
    if (!isLast) setCurrent(c => c + 1);
  };

  const allDone = completed.size === timelineSteps.length;

  return (
    <div style={{ padding: '0.25rem' }}>
      <div className="flag-stripe" style={{ marginBottom: '1rem' }} />
      <h3 style={{ textAlign: 'center', color: 'var(--saffron)', marginBottom: '0.25rem', fontSize: '1rem' }}>🗓️ Election Timeline — Interactive Walkthrough</h3>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>
        Walk through all 8 stages of a real Indian election.
      </p>

      {/* Step progress dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.35rem', marginBottom: '1.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
        {timelineSteps.map((s, i) => (
          <React.Fragment key={s.id}>
            <button
              onClick={() => setCurrent(i)}
              className={`step-dot ${completed.has(i) ? 'done' : i === current ? 'active' : 'pending'}`}
              title={s.title}
            >
              {completed.has(i) ? '✓' : i + 1}
            </button>
            {i < timelineSteps.length - 1 && (
              <div style={{ width: '24px', height: '2px', borderRadius: '2px', backgroundColor: completed.has(i) ? 'var(--india-green)' : 'rgba(255,255,255,0.1)', transition: 'background 0.5s' }} />
            )}
          </React.Fragment>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.28 }}
        >
          <div className="simulator-grid">
            {/* Left: Stage Identity */}
            <div className="glass" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ fontSize: '2.5rem', lineHeight: 1 }}>{step.emoji}</div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Stage {step.id} of {timelineSteps.length}</p>
                  <h4 style={{ margin: 0, color: 'var(--saffron)', fontSize: '1.05rem' }}>{step.title}</h4>
                </div>
              </div>

              <div className="panel-what">
                <h4><Info size={12} style={{ display: 'inline', marginRight: '0.35rem' }} />What's happening</h4>
                <p style={{ fontSize: '0.83rem' }}>{step.activity}</p>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                <button onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0}
                  className="btn btn-outline" style={{ flex: 1, padding: '0.5rem', opacity: current === 0 ? 0.35 : 1 }}>
                  <ChevronLeft size={15} /> Back
                </button>
                <button onClick={handleNext} className="btn btn-primary" style={{ flex: 1, padding: '0.5rem' }}>
                  {isLast ? '🎉 Complete!' : 'Next'} <ChevronRight size={15} />
                </button>
              </div>
            </div>

            {/* Right: Why + Fact */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-why">
                <h4><Target size={12} style={{ display: 'inline', marginRight: '0.35rem' }} />Why this stage exists</h4>
                <p style={{ fontSize: '0.83rem' }}>{step.purpose}</p>
              </div>
              <div className="panel-fact">
                <h4><Lightbulb size={12} style={{ display: 'inline', marginRight: '0.35rem' }} />Did you know?</h4>
                <p style={{ fontSize: '0.83rem' }}>{step.fact}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {allDone && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          style={{ marginTop: '1rem', background: 'rgba(19,136,8,0.12)', border: '1px solid rgba(19,136,8,0.3)', borderRadius: 'var(--radius-md)', padding: '0.875rem 1rem', textAlign: 'center' }}>
          <span style={{ color: 'var(--india-green-lt)', fontWeight: 700 }}>🎉 You've completed all 8 stages of the Indian Election Timeline!</span>
        </motion.div>
      )}
    </div>
  );
};

export default TimelineSimulator;
