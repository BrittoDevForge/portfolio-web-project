import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { ExternalLink, Zap, CheckCircle2, Clock4, ArrowUpRight, Layers } from 'lucide-react';
import { useProfile } from '../hooks/useProfile';
import { API_URL } from '../config';

interface Project {
  _id: string;
  title: string;
  description?: string;
  technologies?: string[];
  githubLink?: string;
  demoLink?: string;
  status: 'planned' | 'ongoing' | 'finished';
}

const EASE = [0.22, 1, 0.36, 1] as const;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const tc = () => ({ bg: 'rgba(99,102,241,0.12)', text: '#818cf8' });

/* gradient art per finished card index */
const CARD_GRADIENTS = [
  'linear-gradient(135deg, #1e0936 0%, #4a044e 40%, #7e22ce 100%)', // 1. Intense Violet
  'linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4338ca 100%)', // 2. Intense Indigo
  'linear-gradient(135deg, #4c0519 0%, #881337 40%, #e11d48 100%)', // 3. Intense Rose
  'linear-gradient(135deg, #064e3b 0%, #065f46 40%, #10b981 100%)', // 4. Medium Emerald
  'linear-gradient(135deg, #422006 0%, #92400e 40%, #f59e0b 100%)', // 5. Lighter Amber
  'linear-gradient(135deg, #083344 0%, #0e7490 40%, #06b6d4 100%)', // 6. Lighter Cyan
];

/* ════════════════════════════════
   HERO STAT COUNTER
════════════════════════════════ */
const Num: React.FC<{ n: number; color: string }> = ({ n, color }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const total = 40;
    const step = () => {
      frame++;
      setCount(Math.round((frame / total) * n));
      if (frame < total) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, n]);
  return <span ref={ref} style={{ color, fontWeight: 900, fontFamily: '"Plus Jakarta Sans", sans-serif', fontSize: '3.4rem', letterSpacing: '-0.06em', lineHeight: 1, textShadow: `0 0 10px ${color}d0, 0 0 20px ${color}80`, position: 'relative', zIndex: 1 }}>{count}</span>;
};

const OngoingCard: React.FC<{ p: Project; idx: number }> = ({ p, idx }) => {
  const [hov, setHov] = useState(false);
  const techs = p.technologies || [];
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: idx * 0.1, duration: 0.6, ease: EASE }}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      style={{
        position: 'relative',
        borderRadius: '18px',
        overflow: 'hidden',
        background: hov
          ? 'linear-gradient(135deg, rgba(6,78,59,0.35) 0%, rgba(6,95,70,0.15) 50%, rgba(5,150,105,0.05) 100%)'
          : 'linear-gradient(135deg, rgba(6,78,59,0.2) 0%, rgba(6,95,70,0.08) 50%, rgba(5,150,105,0.02) 100%)',
        border: `1px solid ${hov ? 'rgba(34,197,94,0.35)' : 'rgba(34,197,94,0.15)'}`,
        boxShadow: hov ? '0 20px 60px rgba(0,0,0,0.5), inset 0 0 20px rgba(34,197,94,0.05)' : '0 8px 30px rgba(0,0,0,0.3)',
        transform: hov ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'all 0.3s cubic-bezier(0.22,1,0.36,1)',
        display: 'flex',
        flexDirection: 'column',
      }}>

      {/* Top glossy bar */}
      <div style={{ height: '2px', background: 'linear-gradient(90deg, rgba(34,197,94,0.8) 0%, rgba(22,163,74,0.5) 60%, transparent 100%)', position: 'relative', zIndex: 1 }} />

      {/* Dot grid texture */}
      <div style={{ position: 'absolute', inset: '2px 0 0 0', backgroundImage: 'radial-gradient(rgba(34,197,94,0.12) 1px, transparent 1px)', backgroundSize: '16px 16px', pointerEvents: 'none' }} />

      <div style={{ padding: '1.75rem 1.75rem', position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top Header Row */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#f0fdf4', fontFamily: '"Plus Jakarta Sans", sans-serif', letterSpacing: '-0.03em', lineHeight: 1.1, margin: 0, marginTop: '0.6rem', paddingRight: '1rem' }}>
            {p.title}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
            {/* Live Build Badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(10px)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: '100px', padding: '0.25rem 0.7rem' }}>
              <motion.span animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.4, repeat: Infinity }}
                style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e', display: 'inline-block', flexShrink: 0 }} />
              <span style={{ fontSize: '0.58rem', fontFamily: '"JetBrains Mono", monospace', color: '#4ade80', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Live Build</span>
            </div>
            {/* Watermark Number */}
            <span style={{ fontSize: '3.5rem', fontWeight: 900, color: 'rgba(34,197,94,0.05)', fontFamily: '"Plus Jakarta Sans", sans-serif', lineHeight: 0.8, userSelect: 'none' }}>
              {String(idx + 1).padStart(2, '0')}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', alignItems: 'stretch', flex: 1 }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: '1.25rem' }}>
            {/* Tech chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
              {techs.map((t, i) => {
                const s = tc(t);
                return <span key={i} style={{ fontSize: '0.62rem', padding: '0.24rem 0.62rem', borderRadius: '5px', background: s.bg, color: s.text, fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, border: `1px solid ${s.text}1e` }}>{t}</span>;
              })}
            </div>
          </div>

          {/* Vertical divider */}
          <div style={{ width: '1px', background: 'linear-gradient(to bottom, rgba(34,197,94,0.05), rgba(34,197,94,0.25), rgba(34,197,94,0.05))', flexShrink: 0 }} />

          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-start' }}>
            <p style={{
              fontSize: '0.85rem',
              color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.8,
              fontFamily: '"Inter", sans-serif',
              margin: 0,
              height: '5.4em',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {p.description || 'No description yet.'}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '0.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(34,197,94,0.08)', marginTop: 'auto' }}>
          {p.githubLink ? (
            <a href={p.githubLink} target="_blank" rel="noopener noreferrer"
              style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.42rem', padding: '0.62rem', borderRadius: '9px', background: '#161b22', border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(255,255,255,0.55)', fontSize: '0.78rem', fontWeight: 700, fontFamily: '"Plus Jakarta Sans", sans-serif', textDecoration: 'none', transition: 'all 0.18s' }}
              onMouseOver={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#21262d'; el.style.color = '#fff'; }}
              onMouseOut={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#161b22'; el.style.color = 'rgba(255,255,255,0.55)'; }}>
              <FaGithub size={13} /> Source Code
            </a>
          ) : (
            <span style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.62rem', borderRadius: '9px', border: '1px dashed rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.18)', fontSize: '0.68rem', fontFamily: '"JetBrains Mono", monospace' }}>private repo</span>
          )}
          {p.demoLink && (
            <a href={p.demoLink} target="_blank" rel="noopener noreferrer"
              style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.42rem', padding: '0.62rem', borderRadius: '9px', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)', color: '#4ade80', fontSize: '0.78rem', fontWeight: 700, fontFamily: '"Plus Jakarta Sans", sans-serif', textDecoration: 'none' }}>
              <ExternalLink size={12} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

/* ════════════════════════════════
   FINISHED — Gradient-header card
════════════════════════════════ */
const FinishedCard: React.FC<{ p: Project; idx: number; total: number }> = ({ p, idx, total }) => {
  const [hov, setHov] = useState(false);
  const grad = CARD_GRADIENTS[idx % CARD_GRADIENTS.length];
  const techs = p.technologies || [];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: idx * 0.07, duration: 0.5, ease: EASE }}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      style={{
        borderRadius: '18px',
        overflow: 'hidden',
        background: '#07080f',
        border: `1px solid ${hov ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.06)'}`,
        boxShadow: hov ? '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08)' : '0 4px 24px rgba(0,0,0,0.35)',
        transform: hov ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'all 0.3s cubic-bezier(0.22,1,0.36,1)',
        display: 'flex',
        flexDirection: 'column',
      }}>

      {/* Gradient header area */}
      <div style={{ minHeight: '120px', padding: '3.5rem 1.4rem 1.2rem 1.4rem', background: grad, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        {/* Dot grid overlay */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '16px 16px', pointerEvents: 'none' }} />
        {/* Glossy overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(255,255,255,0.06) 0%, transparent 60%)', pointerEvents: 'none' }} />
        {/* Number watermark */}
        <span style={{ position: 'absolute', bottom: '-0.5rem', right: '1rem', fontSize: '4rem', fontWeight: 900, color: 'rgba(255,255,255,0.18)', fontFamily: '"Plus Jakarta Sans", sans-serif', lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>
          {String(total - idx).padStart(2, '0')}
        </span>
        {/* Top-left badge */}
        <div style={{ position: 'absolute', top: '1rem', left: '1.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '100px', padding: '0.25rem 0.7rem', zIndex: 1 }}>
          <CheckCircle2 size={10} color="rgba(255,255,255,0.7)" />
          <span style={{ fontSize: '0.58rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', fontFamily: '"JetBrains Mono", monospace', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Shipped</span>
        </div>

        {/* Title */}
        <h3 style={{ position: 'relative', zIndex: 1, fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', fontFamily: '"Plus Jakarta Sans", sans-serif', letterSpacing: '-0.022em', lineHeight: 1.2, margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
          {p.title}
        </h3>
      </div>

      {/* Card body */}
      <div style={{ padding: '1.3rem 1.4rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <p style={{ fontSize: '0.77rem', color: 'rgba(255,255,255,0.33)', lineHeight: 1.75, fontFamily: '"Inter", sans-serif', flex: 1, marginBottom: '1rem' }}>
          {(p.description || '').length > 100 ? p.description!.slice(0, 100) + '…' : p.description || 'No description.'}
        </p>

        {/* Tech chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.28rem', marginBottom: '1.1rem' }}>
          {techs.slice(0, 5).map((t, i) => {
            const s = tc(t);
            return <span key={i} style={{ fontSize: '0.6rem', padding: '0.2rem 0.52rem', borderRadius: '5px', background: s.bg, color: s.text, fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, border: `1px solid ${s.text}1a` }}>{t}</span>;
          })}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '0.45rem', paddingTop: '0.9rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          {p.githubLink ? (
            <a href={p.githubLink} target="_blank" rel="noopener noreferrer"
              style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', padding: '0.58rem', borderRadius: '8px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.5)', fontSize: '0.76rem', fontWeight: 700, fontFamily: '"Plus Jakarta Sans", sans-serif', textDecoration: 'none', transition: 'all 0.18s' }}
              onMouseOver={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'rgba(255,255,255,0.08)'; el.style.color = '#fff'; }}
              onMouseOut={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'rgba(255,255,255,0.04)'; el.style.color = 'rgba(255,255,255,0.5)'; }}>
              <FaGithub size={12} /> Code
            </a>
          ) : (
            <span style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.58rem', borderRadius: '8px', border: '1px dashed rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.15)', fontSize: '0.66rem', fontFamily: '"JetBrains Mono", monospace' }}>private</span>
          )}
          {p.demoLink && (
            <a href={p.demoLink} target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.58rem 0.8rem', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)', textDecoration: 'none', transition: 'all 0.18s' }}
              onMouseOver={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'rgba(255,255,255,0.09)'; el.style.color = '#fff'; }}
              onMouseOut={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'rgba(255,255,255,0.05)'; el.style.color = 'rgba(255,255,255,0.5)'; }}>
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

/* ════════════════════════════════
   PLANNED — Sleek numbered row
════════════════════════════════ */
const PlannedRow: React.FC<{ p: Project; idx: number }> = ({ p, idx }) => {
  const [hov, setHov] = useState(false);
  const grad = CARD_GRADIENTS[idx % CARD_GRADIENTS.length];

  return (
    <motion.article
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-10px' }}
      transition={{ delay: idx * 0.06, duration: 0.45, ease: EASE }}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      style={{
        display: 'flex',
        alignItems: 'stretch',
        minHeight: '90px',
        borderRadius: '14px',
        background: '#07080f',
        border: `1px solid ${hov ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.06)'}`,
        boxShadow: hov ? '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08)' : '0 4px 24px rgba(0,0,0,0.35)',
        transform: hov ? 'translateY(-4px)' : 'translateY(0)',
        cursor: 'default',
        transition: 'all 0.3s cubic-bezier(0.22,1,0.36,1)',
        overflow: 'hidden',
      }}>
      {/* Colored Left Section */}
      <div style={{
        width: '85px',
        background: grad,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        flexShrink: 0
      }}>
        {/* Dot grid overlay */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '12px 12px', pointerEvents: 'none' }} />
        {/* Glossy overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(255,255,255,0.08) 0%, transparent 100%)', pointerEvents: 'none' }} />
        {/* Number */}
        <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'rgba(255,255,255,0.15)', fontFamily: '"Plus Jakarta Sans", sans-serif', zIndex: 1, userSelect: 'none', lineHeight: 1 }}>
          {String(idx + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Main Content Area */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        gap: '1.25rem',
        padding: '1.4rem 1.4rem',
      }}>
        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <span style={{ fontSize: '0.88rem', fontWeight: 700, color: hov ? '#f8fafc' : '#cbd5e1', fontFamily: '"Plus Jakarta Sans", sans-serif', letterSpacing: '-0.018em', display: 'block', transition: 'color 0.2s', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.title}</span>
          {p.description && (
            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontFamily: '"Inter", sans-serif', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: '0.2rem' }}>{p.description}</span>
          )}
        </div>
        {/* Tech mini-chips */}
        <div style={{ display: 'flex', gap: '0.25rem', flexShrink: 0 }}>
          {(p.technologies || []).slice(0, 3).map((t, i) => {
            const s = tc(t);
            return <span key={i} style={{ fontSize: '0.57rem', padding: '0.15rem 0.45rem', borderRadius: '4px', background: s.bg, color: s.text, fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>{t}</span>;
          })}
        </div>
        {/* Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginLeft: '0.5rem', flexShrink: 0 }}>
          <Clock4 size={11} color={hov ? '#fbbf24' : 'rgba(255,255,255,0.18)'} style={{ transition: 'color 0.2s' }} />
          <span style={{ fontSize: '0.6rem', color: hov ? '#fcd34d' : 'rgba(255,255,255,0.2)', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'color 0.2s' }}>Planned</span>
        </div>
      </div>
    </motion.article>
  );
};

/* ════════════════════════════════
   SECTION LABEL
════════════════════════════════ */
const SecLabel: React.FC<{ icon: React.ReactNode; title: string; count: number; color: string; sub?: string }> = ({ icon, title, count, color, sub }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.75rem' }}>
    <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: `${color}15`, border: `1px solid ${color}35`, display: 'flex', alignItems: 'center', justifyContent: 'center', color, flexShrink: 0 }}>{icon}</div>
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.6rem' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 900, fontFamily: '"Plus Jakarta Sans", sans-serif', letterSpacing: '-0.025em', color: '#f1f5f9' }}>{title}</h2>
        <span style={{ fontSize: '0.65rem', fontFamily: '"JetBrains Mono", monospace', color, background: `${color}18`, border: `1px solid ${color}40`, padding: '0.12rem 0.55rem', borderRadius: '100px', fontWeight: 700 }}>{count}</span>
      </div>
      {sub && <p style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.25)', fontFamily: '"JetBrains Mono", monospace', marginTop: '0.1rem' }}>{sub}</p>}
    </div>
    <div style={{ flex: 1, height: '2px', marginLeft: '0.5rem', background: `linear-gradient(90deg, ${color}90, ${color}15, transparent)`, boxShadow: `0 0 12px ${color}40`, borderRadius: '2px' }} />
  </div>
);

/* ════════════════════════════════
   MAIN PAGE
════════════════════════════════ */
const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const { profile } = useProfile();

  useEffect(() => {
    fetch(`${API_URL}/projects`)
      .then(r => r.json())
      .then(d => { if (Array.isArray(d)) setProjects(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const ongoing = projects.filter(p => p.status === 'ongoing');
  const finished = projects.filter(p => p.status === 'finished' || !p.status);
  const planned = projects.filter(p => p.status === 'planned');

  return (
    <div style={{ minHeight: '100vh', background: 'transparent', position: 'relative', overflowX: 'hidden' }}>
      {/* Ambient layers */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', top: '-8%', left: '10%', width: '55vw', height: '55vh', background: 'radial-gradient(ellipse, rgba(34,197,94,0.05) 0%, transparent 60%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', top: '30%', right: '0%', width: '40vw', height: '50vh', background: 'radial-gradient(ellipse, rgba(99,102,241,0.045) 0%, transparent 60%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '0%', left: '5%', width: '35vw', height: '35vh', background: 'radial-gradient(ellipse, rgba(245,158,11,0.035) 0%, transparent 60%)', borderRadius: '50%' }} />
      </div>

      <div style={{ maxWidth: '1380px', margin: '0 auto', padding: '3.5rem 5% 9rem', position: 'relative', zIndex: 1 }}>

        {/* ══════════ HEADER ══════════ */}
        <motion.header initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: EASE }}
          style={{ marginBottom: '3.5rem' }}>

          {/* Eyebrow */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '0.35rem 0.85rem', marginBottom: '1.5rem' }}>
            <Layers size={12} color="rgba(255,255,255,0.35)" />
            <span style={{ fontSize: '0.62rem', fontFamily: '"JetBrains Mono", monospace', color: 'rgba(255,255,255,0.35)', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>portfolio / projects</span>
          </div>

          {/* Headline + stats row */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
            <div>
              <h1 style={{ fontSize: 'clamp(2.8rem, 5vw, 4.2rem)', fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 0.9, marginBottom: '1.1rem' }}>
                <span style={{ color: '#f8fafc', display: 'block' }}>Things I've</span>
                <span style={{ display: 'block', marginTop: '0.1em' }}>
                  <span style={{ background: 'linear-gradient(90deg, #4ade80, #22c55e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Built</span>
                  <span style={{ color: 'rgba(255,255,255,0.1)', margin: '0 0.3em', fontWeight: 300 }}>/</span>
                  <span style={{ background: 'linear-gradient(90deg, #818cf8, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Shipped.</span>
                </span>
              </h1>
              <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.35)', fontFamily: '"Inter", sans-serif', maxWidth: '460px', lineHeight: 1.8 }}>
                Real systems with real code — not tutorials. Backends with auth, databases, and production concerns that recruiters can actually explore.
              </p>
            </div>

            {/* Stat cluster */}
            <div style={{ display: 'flex', alignItems: 'stretch', gap: '0', background: 'rgba(255,255,255,0.015)', backdropFilter: 'blur(32px)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(255,255,255,0.03)' }}>
              {[
                { n: ongoing.length, label: 'Building', color: '#4ade80', icon: <Zap size={18} /> },
                { n: finished.length, label: 'Shipped', color: '#818cf8', icon: <CheckCircle2 size={18} /> },
                { n: planned.length, label: 'Queued', color: '#fcd34d', icon: <Clock4 size={18} /> },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1.8rem 2.8rem', borderRight: i < 2 ? '1px solid rgba(255,255,255,0.04)' : 'none', gap: '0.4rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at center, ${s.color}15 0%, transparent 45%)`, pointerEvents: 'none' }} />
                  <span style={{ color: s.color, opacity: 0.8, zIndex: 1 }}>{s.icon}</span>
                  <Num n={s.n} color={s.color} />
                  <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', fontFamily: '"JetBrains Mono", monospace', textTransform: 'uppercase', letterSpacing: '0.15em', zIndex: 1 }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.header>

        {/* Gradient divider */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(34,197,94,0.4), rgba(129,140,248,0.3), rgba(252,211,77,0.2), transparent)', marginBottom: '3.5rem' }} />

        {/* ══════════ CONTENT ══════════ */}
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '9rem 0', gap: '1rem' }}>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              style={{ width: '38px', height: '38px', borderRadius: '50%', border: '2px solid rgba(99,102,241,0.12)', borderTop: '2px solid #6366f1' }} />
            <p style={{ color: 'rgba(255,255,255,0.15)', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.72rem' }}>loading projects...</p>
          </div>
        ) : projects.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '9rem 2rem' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1.25rem' }}>🛰️</div>
            <p style={{ color: 'rgba(255,255,255,0.18)', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem' }}>No projects yet — add them from the admin panel.</p>
          </div>
        ) : (
          <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>

              {/* ── SECTION 1: ONGOING ── */}
              {ongoing.length > 0 && (
                <section style={{ marginBottom: '5rem' }}>
                  <SecLabel icon={<Zap size={15} />} title="Currently Building" count={ongoing.length} color="#22c55e" sub="// active development" />
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))', gap: '1.1rem' }}>
                    {ongoing.map((p, i) => <OngoingCard key={p._id} p={p} idx={i} />)}
                  </div>
                </section>
              )}

              {/* ── SECTION 2: FINISHED ── */}
              {finished.length > 0 && (
                <section style={{ marginBottom: '5rem' }}>
                  <SecLabel icon={<CheckCircle2 size={15} />} title="Finished Projects" count={finished.length} color="#818cf8" sub="// shipped & complete" />
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.1rem' }}>
                    {finished.map((p, i) => <FinishedCard key={p._id} p={p} idx={i} total={finished.length} />)}
                  </div>
                </section>
              )}

              {/* ── SECTION 3 + CTA: PLANNED + GITHUB — horizontal split ── */}
              <section style={{ marginTop: '5rem' }}>
                <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(255,255,255,0.06), transparent)', marginBottom: '3rem' }} />
                <div style={{ display: 'grid', gridTemplateColumns: '55fr 45fr', gap: '2.5rem', alignItems: 'start' }}>

                  {/* Left 55%: Planned builds */}
                  <div>
                    <SecLabel icon={<Clock4 size={15} />} title="Planned Builds" count={planned.length} color="#f59e0b" sub="// ideas in the queue" />
                    {planned.length === 0 ? (
                      <div style={{ padding: '2.5rem 1.5rem', background: 'rgba(245,158,11,0.03)', border: '1px dashed rgba(245,158,11,0.12)', borderRadius: '14px', textAlign: 'center', color: 'rgba(255,255,255,0.18)', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem' }}>
                        Nothing queued yet
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {planned.map((p, i) => <PlannedRow key={p._id} p={p} idx={i} />)}
                      </div>
                    )}
                  </div>

                  {/* Right 45%: GitHub CTA */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, ease: EASE }}
                    style={{
                      position: 'sticky',
                      top: '2rem',
                      background: 'linear-gradient(135deg, #0b0d1a 0%, #07080f 50%, #030408 100%)',
                      borderRadius: '24px',
                      overflow: 'hidden',
                      boxShadow: '0 25px 50px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(139, 92, 246, 0.08)'
                    }}>

                    {/* Ambient colored overlays */}
                    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at top right, rgba(139, 92, 246, 0.08) 0%, transparent 50%)', pointerEvents: 'none' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at bottom left, rgba(56, 189, 248, 0.05) 0%, transparent 50%)', pointerEvents: 'none' }} />

                    <div style={{ padding: '3rem 2.5rem', position: 'relative', zIndex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.05 }}
                          transition={{ duration: 0.6 }}
                          style={{ width: '46px', height: '46px', borderRadius: '14px', background: 'rgba(139,92,246,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(139,92,246,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(139,92,246,0.05)' }}>
                          <FaGithub size={24} color="#818cf8" />
                        </motion.div>
                        <span style={{ fontSize: '0.75rem', fontFamily: '"JetBrains Mono", monospace', color: '#a5b4fc', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase' }}>open source</span>
                      </div>
                      <h3 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#f8fafc', fontFamily: '"Plus Jakarta Sans", sans-serif', letterSpacing: '-0.025em', lineHeight: 1.1, marginBottom: '1rem' }}>
                        Code lives on GitHub
                      </h3>
                      <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.45)', fontFamily: '"Inter", sans-serif', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                        Every project is backed by real source code. Browse repositories, review my commit history, and analyze how I structure scalable, production-ready systems.
                      </p>
                      <motion.a href={`${profile?.github || 'https://github.com'}?tab=repositories`} target="_blank" rel="noopener noreferrer"
                        whileHover={{ scale: 1.02, boxShadow: '0 15px 30px rgba(99,102,241,0.15)' }}
                        whileTap={{ scale: 0.98 }}
                        style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
                          padding: '1.1rem', borderRadius: '14px',
                          background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                          color: '#ffffff', fontSize: '0.95rem', fontWeight: 800, fontFamily: '"Plus Jakarta Sans", sans-serif',
                          textDecoration: 'none', transition: 'all 0.2s', width: '100%',
                          boxShadow: '0 8px 20px rgba(99,102,241,0.1)'
                        }}>
                        <FaGithub size={18} /> Explore Repositories <ArrowUpRight size={16} />
                      </motion.a>
                      <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem', justifyContent: 'center' }}>
                        <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 10px rgba(74,222,128,0.5)' }} />
                        <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 }}>Committing regularly</span>
                      </div>
                    </div>
                  </motion.div>

                </div>
              </section>

            </motion.div>
          </AnimatePresence>
        )}

      </div>
    </div>
  );
};

export default Projects;
