import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Download, Activity, Server, Smartphone, Wrench } from 'lucide-react';
import { FaGithub, FaLinkedin, FaAws, FaCss3Alt, FaMicrosoft } from 'react-icons/fa';
import {
  SiSpringboot, SiKotlin, SiAndroid, SiPostgresql,
  SiMysql, SiDocker, SiGit, SiSwagger, SiHibernate,
  SiReact, SiNodedotjs, SiMongodb, SiPython,
  SiFirebase, SiNextdotjs, SiTailwindcss, SiTypescript, SiJavascript,
  SiHtml5, SiVuedotjs, SiAngular, SiSvelte, SiGraphql,
  SiRedis, SiKubernetes, SiLinux, SiGooglecloud
} from 'react-icons/si';
import { BiLogoJava } from 'react-icons/bi';
import { HiBriefcase } from 'react-icons/hi';
import { BsShieldLockFill, BsCodeSlash } from 'react-icons/bs';
import { MdEmail } from 'react-icons/md';
import { Link } from 'react-router-dom';
import HeroVisual from '../components/HeroVisual';
import ParticleBackground from '../components/ParticleBackground';
import Counter from '../components/Counter';
import { useProfile } from '../hooks/useProfile';
import { useStats } from '../hooks/useStats';
import { useWorkingTech } from '../hooks/useWorkingTech';

const getIcon = (name: string, size = 24) => {
  if (!name) return <Activity size={size} />;
  switch (name.toLowerCase()) {
    case 'java': return <BiLogoJava size={size} />;
    case 'springboot': return <SiSpringboot size={size} />;
    case 'kotlin': return <SiKotlin size={size} />;
    case 'android': return <SiAndroid size={size} />;
    case 'postgresql': return <SiPostgresql size={size} />;
    case 'mysql': return <SiMysql size={size} />;
    case 'docker': return <SiDocker size={size} />;
    case 'git': return <SiGit size={size} />;
    case 'github': return <FaGithub size={size} />;
    case 'swagger': return <SiSwagger size={size} />;
    case 'hibernate': return <SiHibernate size={size} />;
    case 'react': return <SiReact size={size} />;
    case 'node': return <SiNodedotjs size={size} />;
    case 'mongodb': return <SiMongodb size={size} />;
    case 'python': return <SiPython size={size} />;
    case 'aws': return <FaAws size={size} />;
    case 'firebase': return <SiFirebase size={size} />;
    case 'nextjs': return <SiNextdotjs size={size} />;
    case 'tailwind': return <SiTailwindcss size={size} />;
    case 'typescript': return <SiTypescript size={size} />;
    case 'javascript': return <SiJavascript size={size} />;
    case 'html': return <SiHtml5 size={size} />;
    case 'css': return <FaCss3Alt size={size} />;
    case 'vue': return <SiVuedotjs size={size} />;
    case 'angular': return <SiAngular size={size} />;
    case 'svelte': return <SiSvelte size={size} />;
    case 'graphql': return <SiGraphql size={size} />;
    case 'redis': return <SiRedis size={size} />;
    case 'kubernetes': return <SiKubernetes size={size} />;
    case 'linux': return <SiLinux size={size} />;
    case 'gcp': return <SiGooglecloud size={size} />;
    case 'azure': return <FaMicrosoft size={size} />;
    case 'security': return <BsShieldLockFill size={size} />;
    case 'code': return <BsCodeSlash size={size} />;
    case 'database': return <SiPostgresql size={size} />;
    case 'activity': return <Activity size={size} />;
    default: return <Activity size={size} />;
  }
};

const EASE = [0.22, 1, 0.36, 1] as const;
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/* ── All sections share the same horizontal constraints ── */
const sectionStyle: React.CSSProperties = {
  maxWidth: '1400px',
  margin: '0 auto',
  padding: '0 5%',
  position: 'relative',
  zIndex: 1,
};

const Home: React.FC = () => {
  const { profile } = useProfile();
  const { stats } = useStats();
  const { techs } = useWorkingTech();

  const dynamicSocials = [
    { href: profile.github, icon: <FaGithub size={20} />, hover: '#e2e8f0', label: 'GitHub' },
    { href: profile.linkedin, icon: <FaLinkedin size={20} />, hover: '#0a66c2', label: 'LinkedIn' },
    { href: `mailto:${profile.email}`, icon: <MdEmail size={22} />, hover: '#34d399', label: 'Email' },
  ];



  const techGroups = [
    {
      label: 'Backend', color: '#818cf8', icon: <Server size={22} />,
      techs: techs.filter(t => t.category === 'Backend').map(t => ({ icon: getIcon(t.iconName, 18), name: t.name, color: t.color }))
    },
    {
      label: 'Android', color: '#4ade80', icon: <Smartphone size={22} />,
      techs: techs.filter(t => t.category === 'Android').map(t => ({ icon: getIcon(t.iconName, 18), name: t.name, color: t.color }))
    },
    {
      label: 'Data & Tools', color: '#38bdf8', icon: <Wrench size={22} />,
      techs: techs.filter(t => t.category === 'Data & Tools').map(t => ({ icon: getIcon(t.iconName, 18), name: t.name, color: t.color }))
    },
  ];

  return (
    <div style={{ position: 'relative' }}>


      <ParticleBackground />

      {/* Fixed ambient glow — doesn't scroll */}
      <div style={{
        position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '900px', height: '550px', pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(ellipse at 50% 0%, rgba(79,70,229,0.14) 0%, transparent 65%)',
      }} />

      {/* ══════════════════════════════════
            H E R O
    ══════════════════════════════════ */}
      <section style={{ ...sectionStyle, paddingBottom: '2rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 460px',
          alignItems: 'center',
          gap: '5rem',
          minHeight: '90vh',
          paddingTop: '1rem',
        }}>

          {/* Left — all items left-aligned */}
          <motion.div variants={stagger} initial="hidden" animate="visible"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0' }}>

            {/* ● Open to Work */}
            {profile.openToWork && (
              <motion.div variants={fadeUp}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.22)', padding: '0.38rem 1rem', borderRadius: '100px', marginBottom: '1.75rem' }}>
                <motion.span
                  animate={{ opacity: [1, 0.25, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  style={{ width: '7px', height: '7px', background: '#10b981', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 7px #10b981' }}
                />
                <span style={{ color: '#34d399', fontSize: '0.72rem', fontWeight: 700, fontFamily: '"JetBrains Mono", monospace', letterSpacing: '0.08em' }}>
                  OPEN TO WORK
                </span>
              </motion.div>
            )}

            {/* Name */}
            <motion.h1 variants={fadeUp} className="shimmer-text"
              style={{ fontSize: 'clamp(2.6rem, 3.8vw, 4.4rem)', fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 900, lineHeight: 1.2, letterSpacing: '-0.03em', paddingRight: '0.15em', paddingBottom: '0.05em', marginBottom: '0.75rem' }}>
              {profile.name}
            </motion.h1>

            {/* Role */}
            <motion.p variants={fadeUp}
              style={{ fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)', fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 600, color: 'rgba(255,255,255,0.4)', letterSpacing: '-0.01em', lineHeight: 1, marginBottom: '1.75rem' }}>
              {(profile.role?.split('·') || []).map((r, i, arr) => (
                <React.Fragment key={i}>
                  {r.trim()}
                  {i < arr.length - 1 && <span style={{ color: '#4f46e5', margin: '0 0.55rem', fontWeight: 300, fontSize: '1.5rem', verticalAlign: 'middle' }}>·</span>}
                </React.Fragment>
              ))}
            </motion.p>

            {/* Tagline — left border accent */}
            <motion.div variants={fadeUp}
              style={{ borderLeft: '3px solid rgba(99,102,241,0.4)', paddingLeft: '1.1rem', marginBottom: '1.6rem' }}>
              <p style={{ fontSize: '1rem', fontFamily: '"Inter", sans-serif', fontWeight: 400, lineHeight: 1.9, margin: 0 }}>
                {(profile.bio?.split('\n') || []).map((tag, i, arr) => {
                  const isLast = i === arr.length - 1;
                  return (
                    <React.Fragment key={i}>
                      <span className={isLast ? 'text-gradient' : ''} style={isLast ? { fontWeight: 600 } : { color: `rgba(255,255,255,${0.25 + (i * 0.15)})` }}>{tag}</span><br />
                    </React.Fragment>
                  );
                })}
              </p>
            </motion.div>

            {/* Currently building */}
            {profile.currentBuilding && (
              <motion.div variants={fadeUp}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', background: 'rgba(167,139,250,0.05)', border: '1px solid rgba(167,139,250,0.16)', padding: '0.42rem 0.9rem', borderRadius: '9px', marginBottom: '1.75rem' }}>
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}>
                  <SiSpringboot size={12} color="#a78bfa" />
                </motion.div>
                <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.28)', fontFamily: '"JetBrains Mono", monospace' }}>building</span>
                <span style={{ fontSize: '0.7rem', color: '#c4b5fd', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>{profile.currentBuilding}</span>
              </motion.div>
            )}

            {/* Glowing tech badges */}
            <motion.div variants={fadeUp}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginBottom: '2rem' }}>
              {[
                { icon: <BiLogoJava size={15} />, label: 'Java', c: '#fcd34d', bg: 'rgba(251,191,36,0.13)', b: 'rgba(251,191,36,0.42)', glow: 'rgba(251,191,36,0.22)' },
                { icon: <SiSpringboot size={14} />, label: 'Spring Boot', c: '#86efac', bg: 'rgba(74,222,128,0.10)', b: 'rgba(74,222,128,0.38)', glow: 'rgba(74,222,128,0.18)' },
                { icon: <SiKotlin size={14} />, label: 'Kotlin', c: '#d8b4fe', bg: 'rgba(192,132,252,0.10)', b: 'rgba(192,132,252,0.38)', glow: 'rgba(192,132,252,0.18)' },
                { icon: <SiPostgresql size={14} />, label: 'PostgreSQL', c: '#7dd3fc', bg: 'rgba(56,189,248,0.09)', b: 'rgba(56,189,248,0.32)', glow: 'rgba(56,189,248,0.15)' },
              ].map((b, i) => (
                <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.42rem', background: b.bg, border: `1px solid ${b.b}`, color: b.c, padding: '0.4rem 1rem', borderRadius: '100px', fontSize: '0.78rem', fontWeight: 700, fontFamily: '"JetBrains Mono", monospace', boxShadow: `0 0 14px ${b.glow}, inset 0 0 10px ${b.glow}` }}>
                  {b.icon} {b.label}
                </span>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div variants={fadeUp}
              style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1.75rem', flexWrap: 'wrap' }}>
              <a href={`mailto:${profile.email}`} className="btn-hire" style={{ padding: '0.85rem 2rem', fontSize: '0.92rem' }}>
                <HiBriefcase size={16} /> Hire Me
              </a>
              <Link to="/projects" className="btn-primary" style={{ padding: '0.85rem 1.75rem', fontSize: '0.92rem' }}>
                Projects <ArrowRight size={15} />
              </Link>
              {profile.resume && (
                <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding: '0.85rem 1.6rem', fontSize: '0.92rem', textDecoration: 'none' }}>
                  <Download size={14} /> Résumé
                </a>
              )}
            </motion.div>

            {/* Social icons */}
            <motion.div variants={fadeUp} style={{ display: 'flex', gap: '1.1rem', alignItems: 'center' }}>
              {dynamicSocials.map((s, i) => (
                <a key={i} href={s.href} title={s.label}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  style={{ color: 'rgba(255,255,255,0.25)', transition: 'color 0.2s, transform 0.2s', display: 'inline-flex' }}
                  onMouseOver={e => { e.currentTarget.style.color = s.hover; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                  onMouseOut={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.25)'; e.currentTarget.style.transform = 'none'; }}>
                  {s.icon}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — orbital system */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 0.15 }}
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <HeroVisual />
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════
            T E C H   S T A C K
    ══════════════════════════════════ */}
      <section style={{ ...sectionStyle, paddingBottom: '5rem' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={stagger}>

          {/* Section header */}
          <motion.div variants={fadeUp} style={{ marginBottom: '2.8rem' }}>
            <span className="section-label">// orbit.tech_stack</span>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, letterSpacing: '-0.04em', margin: '0.2rem 0 0.35rem' }}>What I Work With</h2>
            <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.3)', fontFamily: '"Inter", sans-serif', margin: 0 }}>Three planetary systems in my dev universe.</p>
          </motion.div>

          {/* 3-column planet cluster grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.6rem' }}>
            {techGroups.map((group, gi) => (
              <motion.div key={gi} variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                style={{
                  position: 'relative',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.03), inset 0 2px 4px rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(28px)',
                }}
              >
                {/* Subtle top glow line */}
                <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px', background: `linear-gradient(90deg, transparent, ${group.color}80, transparent)`, boxShadow: `0 0 12px ${group.color}` }} />

                {/* Top Right Category Logo */}
                <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', opacity: 0.25, color: group.color, transform: 'scale(1.2)' }}>
                  {group.icon}
                </div>

                {/* Planet header area */}
                <div style={{
                  padding: '2.2rem 1.6rem 1.6rem',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',
                  position: 'relative',
                }}>

                  {/* Large planet orb */}
                  <div style={{ position: 'relative', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {/* Outer spinning orbit */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 12 + gi * 3, repeat: Infinity, ease: 'linear' }}
                      style={{
                        position: 'absolute', inset: 0,
                        borderRadius: '50%',
                        border: `1px dashed ${group.color}45`,
                      }}
                    />
                    {/* Inner orbit */}
                    <div style={{
                      position: 'absolute', inset: '10px',
                      borderRadius: '50%',
                      border: `1px solid ${group.color}15`,
                    }} />
                    {/* The planet */}
                    <motion.div
                      animate={{
                        boxShadow: [
                          `0 0 18px ${group.color}60, 0 0 36px ${group.color}20`,
                          `0 0 26px ${group.color}80, 0 0 50px ${group.color}30`,
                          `0 0 18px ${group.color}60, 0 0 36px ${group.color}20`,
                        ]
                      }}
                      transition={{ duration: 3.2 + gi, repeat: Infinity, ease: 'easeInOut' }}
                      style={{
                        width: '40px', height: '40px', borderRadius: '50%',
                        background: `radial-gradient(circle at 30% 28%, #ffffff, ${group.color} 45%, #050514)`,
                        border: `2px solid ${group.color}`,
                        position: 'relative', zIndex: 2,
                      }}
                    >
                      {/* Saturn-like ring for backend/tools */}
                      {(gi === 0 || gi === 2) && (
                        <div style={{
                          position: 'absolute', top: '50%', left: '50%',
                          width: '64px', height: '14px',
                          transform: 'translate(-50%, -50%) rotate(-15deg)',
                          borderRadius: '50%',
                          border: `1.5px solid ${group.color}70`,
                          boxShadow: `0 0 6px ${group.color}40`,
                          pointerEvents: 'none',
                        }} />
                      )}
                    </motion.div>
                    {/* Moon satellite */}
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 6 + gi * 2, repeat: Infinity, ease: 'linear' }}
                      style={{ position: 'absolute', inset: 0 }}
                    >
                      <div style={{
                        position: 'absolute',
                        top: '-3px', left: '50%',
                        transform: 'translateX(-50%)',
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: '#fff',
                        boxShadow: `0 0 6px ${group.color}`,
                      }} />
                    </motion.div>
                  </div>

                  {/* Group label */}
                  <div style={{ textAlign: 'center' }}>
                    <span style={{
                      fontSize: '0.72rem', fontFamily: '"JetBrains Mono", monospace',
                      fontWeight: 700, color: group.color, letterSpacing: '0.22em', textTransform: 'uppercase',
                    }}>{group.label}</span>
                  </div>
                </div>

                {/* Tech items — vertical list formatted as Docked Station Slots */}
                <div style={{ padding: '1.2rem 1.4rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {group.techs.map((t, ti) => (
                    <motion.div key={ti}
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '0.65rem',
                        padding: '0.65rem 0.85rem',
                        borderRadius: '10px',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.04)',
                        cursor: 'default',
                        transition: 'all 0.22s ease-in-out',
                      }}
                      onMouseOver={e => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = 'rgba(255,255,255,0.04)';
                        el.style.borderColor = `${t.color}70`;
                        el.style.boxShadow = `0 0 12px ${t.color}20`;
                      }}
                      onMouseOut={e => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = 'rgba(255,255,255,0.02)';
                        el.style.borderColor = `${t.color}20`;
                        el.style.boxShadow = 'none';
                      }}
                    >
                      {/* Icon with dashed orbit */}
                      <div style={{ position: 'relative', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <svg style={{ position: 'absolute', inset: '-3px', width: 'calc(100% + 6px)', height: 'calc(100% + 6px)' }} viewBox="0 0 28 28">
                          <circle cx="14" cy="14" r="12" fill="none" stroke={t.color} strokeWidth="0.7" strokeOpacity="0.35" strokeDasharray="2.5 2.5" />
                        </svg>
                        <span style={{ color: t.color, display: 'flex', alignItems: 'center', position: 'relative', zIndex: 1, filter: `drop-shadow(0 0 6px ${t.color})` }}>{t.icon}</span>
                      </div>
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'rgba(255,255,255,0.85)', fontFamily: '"Plus Jakarta Sans", sans-serif' }}>{t.name}</span>
                      {/* Live telemetry blinker */}
                      <motion.div
                        animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                        transition={{ duration: 2.2, repeat: Infinity, delay: ti * 0.2 }}
                        style={{ marginLeft: 'auto', width: '5px', height: '5px', borderRadius: '50%', background: t.color, boxShadow: `0 0 6px ${t.color}` }}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ════════  S T A T S  ════════ */}
      <section style={{ ...sectionStyle, paddingBottom: '5rem' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
          {/* Section header */}
          <div style={{ marginBottom: '2rem' }}>
            <span className="section-label">// telemetry.mission_log</span>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, letterSpacing: '-0.04em', margin: '0.2rem 0 0.3rem' }}>By The Numbers</h2>
            <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.3)', fontFamily: '"Inter", sans-serif', margin: 0 }}>Live telemetry from my dev journey.</p>
          </div>

          {/* Telemetry pods — separate floating nodes */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.4rem',
          }}>
            {stats.map((s, i) => (
              <motion.div key={s._id || i}
                whileHover={{ y: -4, boxShadow: `0 8px 32px rgba(0,0,0,0.6), 0 0 20px ${s.color}25` }}
                transition={{ duration: 0.2 }}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  padding: '2.2rem 1rem 1.8rem',
                  position: 'relative',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '24px',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.03), inset 0 2px 4px rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(28px)',
                  cursor: 'default',
                  overflow: 'hidden',
                }}
              >
                {/* Subtle top glow line */}
                <div style={{ position: 'absolute', top: 0, left: '20%', right: '20%', height: '1px', background: `linear-gradient(90deg, transparent, ${s.color}80, transparent)`, boxShadow: `0 0 12px ${s.color}` }} />

                {/* Realistic Space Vibe Container */}
                <div style={{ position: 'relative', marginBottom: '1.2rem', width: '90px', height: '90px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

                  {/* Local Starfield */}
                  {[{ t: '10%', l: '80%', s: 2, o: 0.8 }, { t: '85%', l: '15%', s: 1, o: 0.5 }, { t: '20%', l: '20%', s: 2, o: 0.6 }, { t: '75%', l: '85%', s: 3, o: 0.9 }].map((st, si) => (
                    <motion.div key={si}
                      animate={{ opacity: [st.o, st.o * 0.2, st.o] }}
                      transition={{ duration: 2 + si, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ position: 'absolute', top: st.t, left: st.l, width: `${st.s}px`, height: `${st.s}px`, borderRadius: '50%', background: 'white', pointerEvents: 'none' }}
                    />
                  ))}

                  {/* Deep Space Orbit */}
                  <motion.div
                    animate={{ rotate: 360, scale: [0.95, 1.05, 0.95] }}
                    transition={{ rotate: { duration: 15 + i * 2, repeat: Infinity, ease: 'linear' }, scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
                    style={{
                      position: 'absolute', top: '50%', left: '50%',
                      width: '85px', height: '85px',
                      transform: 'translate(-50%, -50%)',
                      borderRadius: '50%',
                      border: `1px solid rgba(255,255,255,0.03)`,
                      borderTop: `1px solid ${s.color}60`,
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Realistic 3D Planet */}
                  <motion.div
                    animate={{ y: [-3, 3, -3] }}
                    transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      position: 'relative',
                      width: '56px', height: '56px',
                      borderRadius: '50%',
                      background: `radial-gradient(circle at 30% 30%, ${s.color}bb, ${s.color}40 50%, #000 95%)`,
                      boxShadow: `inset -8px -8px 12px rgba(0,0,0,0.8), inset 4px 4px 10px rgba(255,255,255,0.3), 0 0 20px ${s.color}40`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      zIndex: 1,
                    }}
                  >
                    {/* Holographic Icon Overlay */}
                    <div style={{
                      position: 'absolute', inset: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#ffffff',
                      filter: `drop-shadow(0 0 8px ${s.color})`,
                      opacity: 0.9,
                    }}>
                      {getIcon(s.iconName)}
                    </div>
                  </motion.div>

                  {/* Atmospheric Glow */}
                  <div style={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '65px', height: '65px',
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${s.color}30 0%, transparent 70%)`,
                    pointerEvents: 'none',
                    zIndex: 0,
                  }} />

                </div>

                {/* Count */}
                <div style={{
                  fontSize: '3.4rem', fontWeight: 900,
                  color: s.color,
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  letterSpacing: '-0.06em',
                  lineHeight: 1,
                  textShadow: `0 0 12px ${s.color}50, 0 0 24px ${s.color}30`,
                }}>
                  <Counter target={s.target} suffix={s.suffix} label="" icon={null} color={s.color} />
                </div>

                {/* Label */}
                <span style={{ fontSize: '1rem', fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 800, color: 'rgba(255,255,255,0.95)', marginTop: '0.6rem', letterSpacing: '0.02em' }}>{s.label}</span>
                <span style={{ fontSize: '0.72rem', fontFamily: '"Inter", sans-serif', color: 'rgba(255,255,255,0.4)', marginTop: '0.25rem', textAlign: 'center', lineHeight: 1.4 }}>{s.sub}</span>

                {/* Colored progress bar */}
                <div style={{ width: '60%', height: '3px', borderRadius: '4px', background: 'rgba(255,255,255,0.06)', marginTop: '0.9rem', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min((s.target / (Math.max(s.target, 100))) * 100, 100)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.15, ease: 'easeOut' }}
                    style={{ height: '100%', background: s.color, borderRadius: '4px', boxShadow: `0 0 8px ${s.color}` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ════════  C O N T A C T  ════════ */}
      <section style={{ ...sectionStyle, paddingBottom: '6rem' }}>
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            background: '#040410',
            border: '1px solid rgba(99,102,241,0.35)',
            borderRadius: '22px',
            overflow: 'hidden',
            boxShadow: '0 0 0 1px rgba(99,102,241,0.1), 0 8px 60px rgba(0,0,0,0.6), 0 0 80px rgba(99,102,241,0.07)',
          }}>

            {/* ─── LEFT: Pitch panel ─── */}
            <div style={{ padding: '3.5rem 3rem', position: 'relative', overflow: 'hidden', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
              {/* Left neon accent bar */}
              <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '3px', background: 'linear-gradient(to bottom, #6366f1, #a78bfa, transparent)', opacity: 0.8 }} />
              {/* Star specks */}
              {[{ t: '12%', l: '78%', s: 3, o: 0.5 }, { t: '48%', l: '92%', s: 2, o: 0.3 }, { t: '78%', l: '68%', s: 2, o: 0.25 }, { t: '22%', l: '55%', s: 2, o: 0.2 }].map((st, si) => (
                <div key={si} style={{ position: 'absolute', top: st.t, left: st.l, width: `${st.s}px`, height: `${st.s}px`, borderRadius: '50%', background: 'white', opacity: st.o, pointerEvents: 'none' }} />
              ))}

              <p style={{ fontSize: '0.65rem', color: '#6366f1', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: '1.4rem', position: 'relative', zIndex: 1 }}>// contact.transmission</p>

              <h2 style={{ fontSize: 'clamp(1.8rem, 2.5vw, 2.6rem)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-0.04em', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>
                Let's Build{' '}<span className="text-gradient">Something</span><br />Great Together.
              </h2>

              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.38)', fontFamily: '"Inter", sans-serif', lineHeight: 1.8, marginBottom: '2rem', position: 'relative', zIndex: 1, maxWidth: '340px' }}>
                Seeking my first dev role — backend or Android. If you need an engineer who ships, let's talk.
              </p>

              {/* Info rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', position: 'relative', zIndex: 1 }}>
                {[
                  { label: 'Email', value: profile.email, color: '#34d399' },
                  { label: 'Location', value: profile.location || 'Not Specified', color: '#818cf8' },
                  { label: 'Status', value: profile.openToWork ? 'Available immediately' : 'Currently employed', color: '#f59e0b' },
                ].map((info, idx) => (
                  <div key={idx} style={{
                    display: 'flex', alignItems: 'center', gap: '0.7rem',
                    padding: '0.5rem 0.8rem',
                    borderRadius: '8px',
                    background: '#0e0e24',
                    border: `1px solid ${info.color}25`,
                  }}>
                    <motion.div
                      animate={{ opacity: [1, 0.35, 1] }}
                      transition={{ duration: 2 + idx * 0.4, repeat: Infinity }}
                      style={{ width: '6px', height: '6px', borderRadius: '50%', background: info.color, boxShadow: `0 0 8px ${info.color}`, flexShrink: 0 }}
                    />
                    <span style={{ fontSize: '0.65rem', fontFamily: '"JetBrains Mono", monospace', color: info.color, fontWeight: 700, letterSpacing: '0.1em', minWidth: '56px' }}>{info.label}</span>
                    <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', fontFamily: '"Inter", sans-serif' }}>{info.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ─── RIGHT: CTA panel ─── */}
            <div style={{ padding: '3.5rem 3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.8rem', position: 'relative', overflow: 'hidden' }}>
              {/* Right neon accent */}
              <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '2px', background: 'linear-gradient(to bottom, transparent, #10b981, transparent)', opacity: 0.5 }} />
              {/* Top neon line */}
              <div style={{ position: 'absolute', top: 0, left: '20%', right: '20%', height: '1px', background: '#10b981', opacity: 0.25 }} />

              <p style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)', fontFamily: '"JetBrains Mono", monospace', fontWeight: 600, letterSpacing: '0.18em', marginBottom: '0.3rem' }}>// reach_out.now()</p>

              {/* Hire Me — solid green */}
              <motion.a href={`mailto:${profile.email}`}
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                style={{
                  position: 'relative', overflow: 'hidden',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
                  padding: '1.05rem 2rem', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #059669, #10b981)',
                  color: 'white', fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '0.96rem',
                  textDecoration: 'none',
                  boxShadow: '0 0 24px rgba(16,185,129,0.5)',
                }}
              >
                <motion.div
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
                  style={{ position: 'absolute', top: 0, left: 0, width: '40%', height: '100%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)', pointerEvents: 'none' }}
                />
                <HiBriefcase size={17} /> Hire Me Now
              </motion.a>

              {/* LinkedIn — vivid blue */}
              <motion.a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
                  padding: '0.88rem', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #0a4a8f, #0a66c2)',
                  border: '1px solid rgba(10,102,194,0.6)',
                  color: 'white', fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '0.9rem',
                  textDecoration: 'none',
                  boxShadow: '0 0 20px rgba(10,102,194,0.3)',
                }}
                onMouseOver={e => { const el = e.currentTarget as HTMLElement; el.style.boxShadow = '0 0 30px rgba(10,102,194,0.55)'; el.style.background = 'linear-gradient(135deg, #0d5aad, #1d7de8)'; }}
                onMouseOut={e => { const el = e.currentTarget as HTMLElement; el.style.boxShadow = '0 0 20px rgba(10,102,194,0.3)'; el.style.background = 'linear-gradient(135deg, #0a4a8f, #0a66c2)'; }}
              >
                <FaLinkedin size={18} /> Connect on LinkedIn
              </motion.a>

              {/* GitHub — rich dark with icon glow */}
              <motion.a href={profile.github} target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem',
                  padding: '0.88rem', borderRadius: '10px',
                  background: '#161b22',
                  border: '1px solid rgba(230,237,243,0.15)',
                  color: '#e6edf3', fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, fontSize: '0.9rem',
                  textDecoration: 'none',
                  boxShadow: '0 0 12px rgba(255,255,255,0.04)',
                }}
                onMouseOver={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#21262d'; el.style.borderColor = 'rgba(230,237,243,0.3)'; el.style.boxShadow = '0 0 20px rgba(255,255,255,0.08)'; }}
                onMouseOut={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#161b22'; el.style.borderColor = 'rgba(230,237,243,0.15)'; el.style.boxShadow = '0 0 12px rgba(255,255,255,0.04)'; }}
              >
                <FaGithub size={18} /> View on GitHub
              </motion.a>

              {/* Divider */}
              <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', margin: '0.15rem 0' }} />

              {/* Résumé — violet solid */}
              <motion.a
                href="https://drive.google.com/file/d/14hZq2xKC5d4G0mwtH41xKkdec_eldUft/view?usp=sharing"
                target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.55rem',
                  padding: '0.88rem', borderRadius: '10px',
                  border: '1px solid rgba(167,139,250,0.35)',
                  background: '#130f25',
                  color: '#c4b5fd', fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 600, fontSize: '0.9rem',
                  textDecoration: 'none',
                }}
                onMouseOver={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#1c1535'; el.style.borderColor = 'rgba(167,139,250,0.6)'; el.style.boxShadow = '0 0 20px rgba(167,139,250,0.25)'; }}
                onMouseOut={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#130f25'; el.style.borderColor = 'rgba(167,139,250,0.35)'; el.style.boxShadow = 'none'; }}
              >
                <Download size={16} /> Download Résumé
              </motion.a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
