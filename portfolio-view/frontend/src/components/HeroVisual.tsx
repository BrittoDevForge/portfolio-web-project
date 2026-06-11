import React from 'react';
import { motion } from 'framer-motion';
import { SiSpringboot, SiKotlin, SiAndroid, SiPostgresql, SiDocker, SiGit, SiSwagger } from 'react-icons/si';
import { BiLogoJava } from 'react-icons/bi';
import { BsCodeSlash } from 'react-icons/bs';

const toRad = (deg: number) => (deg * Math.PI) / 180;

const nodeStyle = (radius: number, angleDeg: number, nodeSize = 44): React.CSSProperties => {
  const x = radius * Math.cos(toRad(angleDeg));
  const y = radius * Math.sin(toRad(angleDeg));
  return { position: 'absolute', left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: 'translate(-50%, -50%)', width: nodeSize, height: nodeSize };
};

interface OrbNode { icon: React.ReactNode; label: string; color: string; radius: number; angleDeg: number; ringDur: number; ringDir: number }

const OrbitalNode: React.FC<OrbNode> = ({ icon, label, color, radius, angleDeg, ringDur, ringDir }) => (
  <div style={nodeStyle(radius, angleDeg)}>
    <motion.div
      animate={{ rotate: ringDir * -360 }}
      transition={{ duration: ringDur, repeat: Infinity, ease: 'linear' }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem' }}
    >
      <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: `${color}18`, border: `1.5px solid ${color}45`, display: 'flex', alignItems: 'center', justifyContent: 'center', color, boxShadow: `0 0 18px ${color}28` }}>
        {icon}
      </div>
      <span style={{ fontSize: '0.6rem', fontWeight: 600, color: 'rgba(255,255,255,0.5)', whiteSpace: 'nowrap', fontFamily: '"JetBrains Mono", monospace', letterSpacing: '0.03em' }}>{label}</span>
    </motion.div>
  </div>
);

const SIZE = 460;
const CX = SIZE / 2;
const CY = SIZE / 2;
const R1 = 108;
const R2 = 188;

const innerNodes = [
  { icon: <BiLogoJava size={20} />, label: 'Java', color: '#f59e0b', angleDeg: -90 },
  { icon: <SiSpringboot size={18} />, label: 'Spring Boot', color: '#4ade80', angleDeg: 30 },
  { icon: <SiKotlin size={18} />, label: 'Kotlin', color: '#a855f7', angleDeg: 150 },
];

const outerNodes = [
  { icon: <SiPostgresql size={18} />, label: 'PostgreSQL', color: '#38bdf8', angleDeg: -90 },
  { icon: <SiAndroid size={18} />, label: 'Android', color: '#3ddc84', angleDeg: -30 },
  { icon: <SiSwagger size={18} />, label: 'Swagger', color: '#85e89d', angleDeg: 30 },
  { icon: <SiDocker size={18} />, label: 'Docker', color: '#0ea5e9', angleDeg: 90 },
  { icon: <SiGit size={18} />, label: 'Git', color: '#fb923c', angleDeg: 150 },
  { icon: <BsCodeSlash size={18} />, label: 'REST APIs', color: '#818cf8', angleDeg: 210 },
];

const INNER_DUR = 22;
const OUTER_DUR = 36;

const HeroVisual: React.FC = () => (
  /* Shift the whole visual slightly left so it centres better in its column */
  <div style={{ position: 'relative', width: SIZE, height: SIZE, margin: '0 auto', marginLeft: '-30px' }}>
    <svg width={SIZE} height={SIZE} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
      <defs>
        <radialGradient id="ringGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={CX} cy={CY} r={R2 + 30} fill="url(#ringGrad)" />
      <circle cx={CX} cy={CY} r={R2} fill="none" stroke="rgba(99,102,241,0.18)" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx={CX} cy={CY} r={R1} fill="none" stroke="rgba(139,92,246,0.22)" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx={CX} cy={CY} r={R2 + 28} fill="none" stroke="rgba(99,102,241,0.06)" strokeWidth="1" />
      {innerNodes.map((n, i) => {
        const x = CX + R1 * Math.cos(toRad(n.angleDeg));
        const y = CY + R1 * Math.sin(toRad(n.angleDeg));
        return <line key={i} x1={CX} y1={CY} x2={x} y2={y} stroke={`${n.color}20`} strokeWidth="1" />;
      })}
    </svg>

    <motion.div animate={{ rotate: 360 }} transition={{ duration: INNER_DUR, repeat: Infinity, ease: 'linear' }} style={{ position: 'absolute', inset: 0 }}>
      {innerNodes.map((node, i) => <OrbitalNode key={i} {...node} radius={R1} ringDur={INNER_DUR} ringDir={1} />)}
    </motion.div>

    <motion.div animate={{ rotate: -360 }} transition={{ duration: OUTER_DUR, repeat: Infinity, ease: 'linear' }} style={{ position: 'absolute', inset: 0 }}>
      {outerNodes.map((node, i) => <OrbitalNode key={i} {...node} radius={R2} ringDur={OUTER_DUR} ringDir={-1} />)}
    </motion.div>

    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div
        animate={{ boxShadow: ['0 0 40px rgba(99,102,241,0.55), 0 0 80px rgba(99,102,241,0.2), inset 0 0 30px rgba(139,92,246,0.3)', '0 0 55px rgba(139,92,246,0.65), 0 0 100px rgba(139,92,246,0.25), inset 0 0 30px rgba(6,182,212,0.3)', '0 0 40px rgba(99,102,241,0.55), 0 0 80px rgba(99,102,241,0.2), inset 0 0 30px rgba(139,92,246,0.3)'], scale: [1, 1.04, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ width: '90px', height: '90px', borderRadius: '50%', background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #0891b2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 20, position: 'relative' }}
      >
        <div style={{ position: 'absolute', inset: '-8px', borderRadius: '50%', border: '1px solid rgba(99,102,241,0.35)', boxShadow: 'inset 0 0 20px rgba(99,102,241,0.1)' }} />
        <span style={{ fontSize: '2.2rem', fontWeight: 900, color: 'white', fontFamily: '"Plus Jakarta Sans", sans-serif', letterSpacing: '-0.04em', textShadow: '0 0 20px rgba(255,255,255,0.6)' }}>B</span>
      </motion.div>
    </div>
  </div>
);

export default HeroVisual;
