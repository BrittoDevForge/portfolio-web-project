import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { HiHome, HiCode, HiBriefcase } from 'react-icons/hi';
import { useProfile } from '../hooks/useProfile';

const navLinks = [
  { path: '/', label: 'Home', icon: <HiHome size={18} />, color: '#38bdf8' },
  { path: '/projects', label: 'Projects', icon: <HiCode size={18} />, color: '#c084fc' },
];


/* ── SVG Rocket — proper geometric shape ── */
const SvgRocket = ({ direction = 1, color = '#818cf8' }: { direction?: number; color?: string }) => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" style={{ transform: direction > 0 ? 'rotate(90deg)' : 'rotate(-90deg)', filter: `drop-shadow(0 0 6px ${color}) drop-shadow(0 0 14px ${color}60)` }}>
    {/* Body */}
    <path d="M18 3 L24 20 L18 17 L12 20 Z" fill={color} />
    {/* Nose */}
    <path d="M18 3 L21 10 L18 9 L15 10 Z" fill="white" opacity="0.9" />
    {/* Left fin */}
    <path d="M12 20 L8 27 L14 23 Z" fill={color} opacity="0.7" />
    {/* Right fin */}
    <path d="M24 20 L28 27 L22 23 Z" fill={color} opacity="0.7" />
    {/* Exhaust glow */}
    <ellipse cx="18" cy="21" rx="3" ry="2" fill="white" opacity="0.6" />
    <ellipse cx="18" cy="24" rx="2" ry="3" fill={color} opacity="0.4" />
  </svg>
);

/* ── SVG Satellite ── */
const SvgSatellite = ({ color = '#38bdf8' }: { color?: string }) => (
  <svg width="48" height="20" viewBox="0 0 48 20" fill="none" style={{ filter: `drop-shadow(0 0 5px ${color}) drop-shadow(0 0 10px ${color}50)` }}>
    {/* Left solar panel */}
    <rect x="0" y="7" width="14" height="6" rx="1" fill={color} opacity="0.7" />
    <line x1="2" y1="7" x2="2" y2="13" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
    <line x1="5" y1="7" x2="5" y2="13" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
    <line x1="8" y1="7" x2="8" y2="13" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
    <line x1="11" y1="7" x2="11" y2="13" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
    {/* Body */}
    <rect x="15" y="5" width="18" height="10" rx="2" fill="#1e1e3a" stroke={color} strokeWidth="1" />
    <rect x="18" y="7" width="12" height="6" rx="1" fill={color} opacity="0.2" />
    <circle cx="24" cy="10" r="2" fill={color} />
    <circle cx="24" cy="10" r="1" fill="white" />
    {/* Right solar panel */}
    <rect x="34" y="7" width="14" height="6" rx="1" fill={color} opacity="0.7" />
    <line x1="36" y1="7" x2="36" y2="13" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
    <line x1="39" y1="7" x2="39" y2="13" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
    <line x1="42" y1="7" x2="42" y2="13" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
    <line x1="45" y1="7" x2="45" y2="13" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
    {/* Antenna */}
    <line x1="24" y1="5" x2="24" y2="1" stroke={color} strokeWidth="1" />
    <circle cx="24" cy="1" r="1.5" fill={color} />
  </svg>
);

/* Rocket flying across */
const FlyingRocket = ({ delay = 0, top = '8%', direction = 1, color = '#818cf8' }: { delay?: number; top?: string; direction?: number; color?: string }) => (
  <motion.div
    initial={{ x: direction > 0 ? '-80px' : 'calc(100vw + 80px)', opacity: 0 }}
    animate={{ x: direction > 0 ? 'calc(100vw + 80px)' : '-80px', opacity: [0, 1, 1, 0] }}
    transition={{ duration: 20 + delay * 4, repeat: Infinity, repeatDelay: 10 + delay * 5, ease: 'linear', delay }}
    style={{ position: 'absolute', top, pointerEvents: 'none', zIndex: 999 }}
  >
    {/* Exhaust trail */}
    <div style={{ position: 'absolute', top: '50%', left: direction > 0 ? '-30px' : 'auto', right: direction < 0 ? '-30px' : 'auto', transform: 'translateY(-50%)', width: '28px', height: '2px', background: `linear-gradient(${direction > 0 ? 'to left' : 'to right'}, transparent, ${color}80)` }} />
    <SvgRocket direction={direction} color={color} />
  </motion.div>
);

/* Satellite drifting */
const Satellite = ({ delay = 0, top = '5%', color = '#38bdf8' }: { delay?: number; top?: string; color?: string }) => (
  <motion.div
    initial={{ x: 'calc(100vw + 100px)', opacity: 0 }}
    animate={{ x: '-100px', opacity: [0, 0.9, 0.9, 0] }}
    transition={{ duration: 28 + delay * 6, repeat: Infinity, repeatDelay: 15 + delay * 8, ease: 'linear', delay }}
    style={{ position: 'absolute', top, pointerEvents: 'none', zIndex: 999 }}
  >
    <SvgSatellite color={color} />
  </motion.div>
);

/* Shooting star */
const ShootingStar = ({ delay = 0, top = '20%' }: { delay?: number; top?: string }) => (
  <motion.div
    initial={{ x: 'calc(100vw)', opacity: 0 }}
    animate={{ x: '-200px', opacity: [0, 1, 0] }}
    transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 14 + delay * 7, ease: 'easeIn', delay }}
    style={{ position: 'absolute', top, pointerEvents: 'none', zIndex: 998 }}
  >
    <div style={{ width: '90px', height: '1.5px', background: 'linear-gradient(to left, white, rgba(255,255,255,0.6), transparent)', borderRadius: '2px', boxShadow: '0 0 8px white, 0 0 4px rgba(129,140,248,0.8)' }} />
    <div style={{ position: 'absolute', right: 0, top: '-1px', width: '4px', height: '4px', borderRadius: '50%', background: 'white', boxShadow: '0 0 8px white' }} />
  </motion.div>
);

/* ── Custom Solar System Header Components ── */
const SunCoreLogo = () => (
  <div style={{ position: 'relative', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    {/* Corona glow layers */}
    <motion.div
      animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      style={{ position: 'absolute', inset: '-6px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.3) 0%, transparent 70%)' }}
    />
    <motion.div
      animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      style={{ position: 'absolute', inset: '-2px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(239,68,68,0.2) 0%, transparent 70%)' }}
    />
    {/* Sun body */}
    <div style={{
      width: '16px',
      height: '16px',
      borderRadius: '50%',
      background: 'radial-gradient(circle at 35% 30%, #fffbeb, #fbbf24 60%, #ea580c)',
      boxShadow: '0 0 12px #f59e0b, 0 0 24px #ef4444',
      zIndex: 2
    }} />
    {/* Planetary Orbit Ring around Logo */}
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      style={{ position: 'absolute', inset: '-4px', borderRadius: '50%', border: '0.8px dashed rgba(245,158,11,0.25)' }}
    >
      <div style={{ position: 'absolute', top: '-2px', left: '50%', transform: 'translateX(-50%)', width: '4px', height: '4px', borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 4px #38bdf8' }} />
    </motion.div>
  </div>
);

const EarthIcon = ({ active }: { active: boolean }) => (
  <div style={{ position: 'relative', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{
      width: '11px',
      height: '11px',
      borderRadius: '50%',
      background: active ? 'radial-gradient(circle at 35% 30%, #93c5fd, #3b82f6 60%, #1e3a8a)' : 'radial-gradient(circle at 35% 30%, #f1f5f9, #94a3b8 70%, #475569)',
      boxShadow: active ? '0 0 8px rgba(59,130,246,0.6)' : 'none',
      transition: 'all 0.3s',
      zIndex: 2
    }} />
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
      style={{ position: 'absolute', inset: '-2px', borderRadius: '50%', border: '0.5px dashed rgba(255,255,255,0.15)', zIndex: 1 }}
    >
      <div style={{ position: 'absolute', top: '-1.5px', left: '50%', transform: 'translateX(-50%)', width: '3px', height: '3px', borderRadius: '50%', background: '#fff', boxShadow: '0 0 3px #fff' }} />
    </motion.div>
  </div>
);

const SaturnIcon = ({ active }: { active: boolean }) => (
  <div style={{ position: 'relative', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      background: active ? 'radial-gradient(circle at 35% 30%, #c084fc, #a855f7 60%, #581c87)' : 'radial-gradient(circle at 35% 30%, #f1f5f9, #94a3b8 70%, #475569)',
      boxShadow: active ? '0 0 8px rgba(168,85,247,0.6)' : 'none',
      transition: 'all 0.3s',
      zIndex: 2
    }} />
    <div style={{
      position: 'absolute',
      width: '18px',
      height: '5px',
      borderRadius: '50%',
      border: active ? '1.5px solid rgba(192,132,252,0.8)' : '1.5px solid rgba(148,163,184,0.5)',
      transform: 'rotate(-20deg)',
      zIndex: 3,
      pointerEvents: 'none',
      boxShadow: active ? '0 0 6px rgba(192,132,252,0.3)' : 'none',
      transition: 'all 0.3s',
    }} />
  </div>
);


const ActiveRocket = () => (
  <motion.div
    layoutId="active-rocket-nav"
    style={{
      position: 'absolute',
      top: '50%',
      marginTop: '-9px',
      right: '5px',
      width: '18px',
      height: '18px',
      zIndex: 10,
      pointerEvents: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
    transition={{ type: 'spring', stiffness: 220, damping: 20 }}
  >
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" style={{ transform: 'rotate(90deg)' }}>
      <path d="M12 2C12 2 17 8 17 14C17 16.76 14.76 19 12 19C9.24 19 7 16.76 7 14C7 8 12 2 12 2Z" fill="#818cf8" />
      <path d="M12 2C12 2 14 7 14 11C14 13.5 13 15 12 15C11 15 10 13.5 10 11C10 7 12 2 12 2Z" fill="#c4b5fd" />
      <motion.path
        d="M12 19C12 20.5 11 22 12 23C13 22 12 20.5 12 19Z"
        stroke="#f59e0b"
        strokeWidth="1.5"
        animate={{ scaleY: [1, 1.4, 1] }}
        transition={{ duration: 0.15, repeat: Infinity }}
      />
    </svg>
  </motion.div>
);

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hovLink, setHovLink] = useState<string | null>(null);
  const { profile } = useProfile();

  const dynamicSocials = [
    { href: profile.github, icon: <FaGithub size={15} />, color: '#e2e8f0', bg: '#1a1a2e', glow: 'rgba(226,232,240,0.25)', label: 'GitHub' },
    { href: profile.linkedin, icon: <FaLinkedin size={15} />, color: '#0a66c2', bg: '#0a1628', glow: 'rgba(10,102,194,0.4)', label: 'LinkedIn' },
    { href: `mailto:${profile.email}`, icon: <MdEmail size={16} />, color: '#34d399', bg: '#0a1f18', glow: 'rgba(52,211,153,0.4)', label: 'Email' },
  ];

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>

      {/* ── LIVE SKY ELEMENTS ── */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 998, overflow: 'hidden' }}>
        <FlyingRocket delay={0} top="7%" direction={1} color="#818cf8" />
        <FlyingRocket delay={9} top="13%" direction={-1} color="#34d399" />
        <FlyingRocket delay={15} top="20%" direction={1} color="#fb7185" />
        <Satellite delay={3} top="4%" color="#38bdf8" />
        <Satellite delay={8} top="16%" color="#c084fc" />
        <Satellite delay={14} top="12%" color="#f59e0b" />
        <ShootingStar delay={0} top="3%" />
        <ShootingStar delay={6} top="8%" />
        <ShootingStar delay={11} top="5%" />
        <ShootingStar delay={15} top="15%" />
      </div>

      {/* ════════════════════════════════════
           S P A C E C R A F T   C O C K P I T   H U D
      ════════════════════════════════════ */}
      <header style={{
        position: 'fixed',
        top: '1rem',
        left: 0,
        right: 0,
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 1.5rem',
        pointerEvents: 'none',
      }}>
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{
            pointerEvents: 'auto',
            width: '100%',
            maxWidth: '840px',
            background: scrolled ? 'rgba(4, 4, 15, 0.82)' : 'rgba(6, 6, 22, 0.7)',
            backgroundImage: 'radial-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px)',
            backgroundSize: '10px 10px',
            border: '1px solid rgba(99, 102, 241, 0.22)',
            borderRadius: '24px', // Fully rounded corners
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.7), 0 0 15px rgba(99, 102, 241, 0.1)',
            padding: '0.4rem 1.1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Neon Corner Brackets */}
          <div style={{ position: 'absolute', top: '3px', left: '3px', width: '7px', height: '7px', borderTop: '2px solid #818cf8', borderLeft: '2px solid #818cf8', filter: 'drop-shadow(0 0 3px #818cf8)' }} />
          <div style={{ position: 'absolute', top: '3px', right: '3px', width: '7px', height: '7px', borderTop: '2px solid #818cf8', borderRight: '2px solid #818cf8', filter: 'drop-shadow(0 0 3px #818cf8)' }} />
          <div style={{ position: 'absolute', bottom: '3px', left: '3px', width: '7px', height: '7px', borderBottom: '2px solid #818cf8', borderLeft: '2px solid #818cf8', filter: 'drop-shadow(0 0 3px #818cf8)' }} />
          <div style={{ position: 'absolute', bottom: '3px', right: '3px', width: '7px', height: '7px', borderBottom: '2px solid #818cf8', borderRight: '2px solid #818cf8', filter: 'drop-shadow(0 0 3px #818cf8)' }} />

          {/* Sweeping Radar Scan Beam */}
          <motion.div
            animate={{ x: ['-20%', '120%'] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '80px',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #38bdf8, transparent)',
              boxShadow: '0 0 10px #38bdf8',
              pointerEvents: 'none',
            }}
          />

          {/* LEFT: SOLAR SYSTEM LOGO & BRAND */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1.1rem' }}>
            <SunCoreLogo />
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#f1f5f9', fontFamily: '"Plus Jakarta Sans", sans-serif', letterSpacing: '-0.015em', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = '#818cf8'} onMouseOut={e => e.currentTarget.style.color = '#f1f5f9'}>
              {profile.name}
            </span>
          </Link>

          {/* MIDDLE: ORBIT TRACK NAV */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            padding: '0.2rem',
            gap: '0.2rem',
            background: 'rgba(255, 255, 255, 0.01)',
            border: '1px solid rgba(255, 255, 255, 0.03)',
            borderRadius: '100px', // Fully rounded
          }}>
            {/* Dashed orbit track line */}
            <div style={{
              position: 'absolute',
              left: '1.4rem',
              right: '1.4rem',
              top: '50%',
              height: '1px',
              borderTop: '1px dashed rgba(99, 102, 241, 0.2)',
              zIndex: 0,
              pointerEvents: 'none',
            }} />

            {navLinks.map(item => {
              const active = location.pathname === item.path;
              const isHov = hovLink === item.path;
              return (
                <Link key={item.path} to={item.path}
                  onMouseEnter={() => setHovLink(item.path)}
                  onMouseLeave={() => setHovLink(null)}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.45rem 1.6rem 0.45rem 0.85rem',
                    borderRadius: '100px', // Fully rounded
                    fontSize: '0.78rem',
                    fontWeight: active ? 700 : 500,
                    color: active ? '#fff' : isHov ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.4)',
                    textDecoration: 'none',
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    transition: 'color 0.22s',
                    zIndex: 1,
                  }}
                >
                  <AnimatePresence>
                    {active && (
                      <motion.div
                        layoutId="active-nav-bg"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '100px', // Fully rounded
                          background: `${item.color}14`,
                          border: `1px solid ${item.color}35`,
                          zIndex: -1,
                        }}
                        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      />
                    )}
                  </AnimatePresence>
                  {!active && isHov && (
                    <div style={{ position: 'absolute', inset: 0, borderRadius: '100px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', zIndex: -1 }} />
                  )}

                  {/* Planet Icon */}
                  {item.path === '/' && <EarthIcon active={active || isHov} />}
                  {item.path === '/projects' && <SaturnIcon active={active || isHov} />}

                  {item.label}

                  {/* Travelling active rocket */}
                  {active && <ActiveRocket />}
                </Link>
              );
            })}
          </div>

          {/* RIGHT: COLOURED SOCIAL TELEMETRY & SYSTEM STATE */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            {/* System Status Indicators */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.52rem', fontFamily: '"JetBrains Mono", monospace', color: 'rgba(99,102,241,0.5)', letterSpacing: '0.05em' }}>[SYS.OK]</span>
              <div style={{ display: 'flex', gap: '3px' }}>
                {['#34d399', '#818cf8', '#a78bfa'].map((c, idx) => (
                  <motion.div
                    key={idx}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: idx * 0.4 }}
                    style={{ width: '4px', height: '4px', borderRadius: '50%', background: c, boxShadow: `0 0 4px ${c}` }}
                  />
                ))}
              </div>
            </div>

            <div style={{ width: '1px', height: '14px', background: 'rgba(255,255,255,0.08)' }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              {dynamicSocials.map((s, i) => (
                <motion.a key={i} href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  title={s.label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: s.color,
                    background: s.bg,
                    border: `1px solid ${s.color}35`,
                    textDecoration: 'none',
                    boxShadow: `0 0 10px ${s.color}15`,
                    transition: 'all 0.2s',
                  }}
                  onMouseOver={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.boxShadow = `0 0 16px ${s.glow}, 0 0 30px ${s.color}20`;
                    el.style.borderColor = `${s.color}80`;
                  }}
                  onMouseOut={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.boxShadow = `0 0 10px ${s.color}15`;
                    el.style.borderColor = `${s.color}35`;
                  }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>

            <div style={{ width: '1px', height: '14px', background: 'rgba(255,255,255,0.08)' }} />

            {/* Hire Me capsule */}
            <motion.a href={`mailto:${profile.email}`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 450, damping: 22 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                background: 'linear-gradient(135deg, #059669, #10b981)',
                color: 'white',
                padding: '0.4rem 0.95rem',
                borderRadius: '100px', // Fully rounded
                fontSize: '0.72rem',
                fontWeight: 700,
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                textDecoration: 'none',
                boxShadow: '0 0 16px rgba(16,185,129,0.45)',
                border: '1px solid rgba(16,185,129,0.3)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <motion.div
                animate={{ x: ['-130%', '230%'] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
                style={{ position: 'absolute', top: 0, left: 0, width: '40%', height: '100%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)', pointerEvents: 'none' }}
              />
              <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#6ee7b7', boxShadow: '0 0 4px #6ee7b7', display: 'block' }} />
              <HiBriefcase size={11} />
              Hire Me
            </motion.a>
          </div>
        </motion.div>
      </header>

      <main style={{ flex: 1, paddingTop: '5.5rem' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ── UNIFIED CELESTIAL FLOATING FOOTER ── */}
      <footer style={{
        margin: '2rem auto 2.5rem auto',
        width: '90%',
        maxWidth: '1200px',
        background: 'rgba(4, 4, 15, 0.82)',
        backgroundImage: 'radial-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px)',
        backgroundSize: '10px 10px',
        border: '1px solid rgba(99, 102, 241, 0.22)',
        borderRadius: '0px 16px 0px 16px', // Matching industrial alternate corners
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.7), 0 0 15px rgba(99, 102, 241, 0.1)',
        position: 'relative',
        zIndex: 10,
        padding: '1.1rem 1.4rem',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        overflow: 'hidden',
      }}>
        {/* Neon Corner Brackets */}
        <div style={{ position: 'absolute', top: '3px', left: '3px', width: '5px', height: '5px', borderTop: '1px solid #818cf8', borderLeft: '1px solid #818cf8', opacity: 0.6 }} />
        <div style={{ position: 'absolute', top: '3px', right: '3px', width: '5px', height: '5px', borderTop: '1px solid #818cf8', borderRight: '1px solid #818cf8', opacity: 0.6 }} />
        <div style={{ position: 'absolute', bottom: '3px', left: '3px', width: '5px', height: '5px', borderBottom: '1px solid #818cf8', borderLeft: '1px solid #818cf8', opacity: 0.6 }} />
        <div style={{ position: 'absolute', bottom: '3px', right: '3px', width: '5px', height: '5px', borderBottom: '1px solid #818cf8', borderRight: '1px solid #818cf8', opacity: 0.6 }} />

        {/* Sweeping Radar Scan Beam */}
        <motion.div
          animate={{ x: ['-20%', '120%'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '60px',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #38bdf8, transparent)',
            boxShadow: '0 0 8px #38bdf8',
            pointerEvents: 'none',
          }}
        />

        {/* Glow */}
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '400px', height: '100px', background: 'radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          {/* Left: mini orrery + branding */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ position: 'relative', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1px dashed rgba(99,102,241,0.22)' }}
              >
                <div style={{ position: 'absolute', top: '-2px', left: '50%', transform: 'translateX(-50%)', width: '3.5px', height: '3.5px', borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 5px #38bdf8' }} />
              </motion.div>
              <motion.div
                animate={{ boxShadow: ['0 0 5px #f59e0b', '0 0 10px #f59e0b70', '0 0 5px #f59e0b'] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #fffbeb, #fbbf24)', zIndex: 1 }}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#f1f5f9', fontFamily: '"Plus Jakarta Sans", sans-serif', letterSpacing: '-0.01rem' }}>{profile.name}</span>
              <span style={{ fontSize: '0.55rem', fontFamily: '"JetBrains Mono", monospace', color: 'rgba(99,102,241,0.5)', letterSpacing: '0.12em' }}>DEV·SYS</span>
            </div>
          </div>

          {/* Center: status & active telemetry */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <motion.div animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 2, repeat: Infinity }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
                padding: '0.2rem 0.65rem',
                borderRadius: '100px',
                background: 'rgba(52,211,153,0.06)',
                border: '1px solid rgba(52,211,153,0.18)',
                fontSize: '0.62rem',
                color: '#34d399',
                fontFamily: '"Inter", sans-serif',
                fontWeight: 600
              }}
            >
              <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#34d399', boxShadow: '0 0 4px #34d399', display: 'inline-block' }} />
              Available for projects
            </motion.div>
            <span style={{ fontSize: '0.62rem', fontFamily: '"JetBrains Mono", monospace', color: 'rgba(255,255,255,0.18)', letterSpacing: '0.04em' }}>{profile.location ? profile.location.split('·')[0].trim() : 'Earth'}</span>
          </div>

          {/* Right: socials + copyright */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              {dynamicSocials.map((s, i) => (
                <motion.a key={i} href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: s.color,
                    background: s.bg,
                    border: `1px solid ${s.color}25`,
                    textDecoration: 'none',
                    boxShadow: `0 0 6px ${s.color}10`,
                  }}
                  onMouseOver={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.boxShadow = `0 0 12px ${s.color}40`;
                    el.style.borderColor = `${s.color}70`;
                  }}
                  onMouseOut={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.boxShadow = `0 0 6px ${s.color}10`;
                    el.style.borderColor = `${s.color}25`;
                  }}
                >
                  {React.cloneElement(s.icon as React.ReactElement<{ size?: number }>, { size: 12 })}
                </motion.a>
              ))}
            </div>
            <div style={{ width: '1px', height: '12px', background: 'rgba(255,255,255,0.06)' }} />
            <span style={{ fontSize: '0.58rem', fontFamily: '"JetBrains Mono", monospace', color: 'rgba(255,255,255,0.12)', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>
              © {new Date().getFullYear()} {profile.name}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
