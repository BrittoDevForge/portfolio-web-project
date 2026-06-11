import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiCode, HiUser, HiLogout, HiPlus, HiTrash, HiCheck, HiX,
  HiPencil, HiEye, HiDatabase, HiArrowUp, HiArrowDown, HiRefresh
} from 'react-icons/hi';
import { BsShieldLockFill, BsCodeSlash } from 'react-icons/bs';
import { FaGithub, FaLinkedin, FaAws, FaCss3Alt, FaMicrosoft } from 'react-icons/fa';
import {
  SiGit, SiAndroid, SiSpringboot, SiKotlin, SiPostgresql,
  SiMysql, SiDocker, SiSwagger, SiHibernate, SiReact, SiNodedotjs,
  SiMongodb, SiPython, SiFirebase, SiNextdotjs,
  SiTailwindcss, SiTypescript, SiJavascript, SiHtml5,
  SiVuedotjs, SiAngular, SiSvelte, SiGraphql, SiRedis,
  SiKubernetes, SiLinux, SiGooglecloud
} from 'react-icons/si';
import { BiLogoJava } from 'react-icons/bi';
import { Activity } from 'lucide-react';
import { MdEmail } from 'react-icons/md';
import { Link } from 'react-router-dom';

const API = 'http://localhost:5001/api';

const getIcon = (name: string, size = 24) => {
  if (!name) return <BsCodeSlash size={size} />;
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
    default: return <BsCodeSlash size={size} />;
  }
};

/* ── SPRING CONFIGS FOR FLUID MOTION ── */
const SPRING_TRANSITION = { type: 'spring', stiffness: 200, damping: 20 } as const;
const BOUNCE_TRANSITION = { type: 'spring', stiffness: 350, damping: 15 } as const;

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: SPRING_TRANSITION }
};

/* ───────────── Interfaces ───────────── */
interface Project {
  _id: string;
  title: string;
  description?: string;
  technologies?: string[];
  githubLink?: string;
  demoLink?: string;
  status: 'planned' | 'ongoing' | 'finished';
}

interface Profile {
  name?: string;
  role?: string;
  bio?: string;
  currentBuilding?: string;
  location?: string;
  openToWork?: boolean;
  email?: string;
  linkedin?: string;
  github?: string;
  resume?: string;
}

interface Stat {
  _id: string;
  target: number;
  suffix?: string;
  label: string;
  sub: string;
  color: string;
  iconName: string;
  ring: boolean;
  order: number;
}

interface WorkingTech {
  _id: string;
  name: string;
  category: 'Backend' | 'Android' | 'Data & Tools';
  iconName: string;
  color: string;
  order: number;
}

/* ───────────── Toast Component ───────────── */
const Toast: React.FC<{ msg: string; type: 'ok' | 'err'; onDone: () => void }> = ({ msg, type, onDone }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, x: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.8, filter: 'blur(5px)' }}
      transition={SPRING_TRANSITION}
      className={`toast-box ${type === 'ok' ? 'toast-box-success' : 'toast-box-error'}`}>
      <span style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        background: type === 'ok' ? 'rgba(0,255,136,0.15)' : 'rgba(255,51,102,0.15)'
      }}>
        {type === 'ok' ? <HiCheck size={14} /> : <HiX size={14} />}
      </span>
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem' }}>{msg}</span>
    </motion.div>
  );
};

/* ───────────── Status Badge ───────────── */
const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  return (
    <span className={`badge badge-${status}`}>
      <span style={{
        width: '5px',
        height: '5px',
        borderRadius: '50%',
        background: 'currentColor',
        display: 'inline-block',
        boxShadow: `0 0 8px currentColor`
      }} />
      {status}
    </span>
  );
};

/* ═══════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════ */
const Admin: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'projects' | 'profile' | 'stats' | 'workingtech'>('profile');
  const [toast, setToast] = useState<{ msg: string; type: 'ok' | 'err' } | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState<Stat[]>([]);
  const [workingTechs, setWorkingTechs] = useState<WorkingTech[]>([]);
  const [dbConnected, setDbConnected] = useState<boolean>(true);
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  /* Form visibility toggles */
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showStatForm, setShowStatForm] = useState(false);
  const [showTechForm, setShowTechForm] = useState(false);

  /* Project Form States */
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [techs, setTechs] = useState('');
  const [github, setGithub] = useState('');
  const [demo, setDemo] = useState('');
  const [status, setStatus] = useState<'planned' | 'ongoing' | 'finished'>('finished');
  const [editProjectId, setEditProjectId] = useState<string | null>(null);

  /* Profile Form States */
  const [pName, setPName] = useState('');
  const [pRole, setPRole] = useState('');
  const [pBio, setPBio] = useState('');
  const [pCurrentBuilding, setPCurrentBuilding] = useState('');
  const [pLocation, setPLocation] = useState('');
  const [pOpenToWork, setPOpenToWork] = useState(true);
  const [pEmail, setPEmail] = useState('');
  const [pLinkedin, setPLinkedin] = useState('');
  const [pGithub, setPGithub] = useState('');
  const [pResume, setPResume] = useState('');

  /* Stats Form States */
  const [sTarget, setSTarget] = useState<number>(0);
  const [sSuffix, setSSuffix] = useState('');
  const [sLabel, setSLabel] = useState('');
  const [sSub, setSSub] = useState('');
  const [sColor, setSColor] = useState('#00f0ff');
  const [sIconName, setSIconName] = useState('git');
  const [sRing, setSRing] = useState(false);
  const [sOrder, setSOrder] = useState<number>(0);
  const [editStatId, setEditStatId] = useState<string | null>(null);

  /* WorkingTech Form States */
  const [wtName, setWtName] = useState('');
  const [wtCategory, setWtCategory] = useState<'Backend' | 'Android' | 'Data & Tools'>('Backend');
  const [wtIconName, setWtIconName] = useState('');
  const [wtColor, setWtColor] = useState('#818cf8');
  const [editTechId, setEditTechId] = useState<string | null>(null);

  const notify = useCallback((msg: string, type: 'ok' | 'err' = 'ok') => setToast({ msg, type }), []);

  const fetchData = useCallback(() => {
    if (!isLoggedIn) return;

    fetch(`${API}/health`)
      .then(r => r.json())
      .then(d => setDbConnected(d.dbConnected))
      .catch(() => setDbConnected(false));

    fetch(`${API}/profile`)
      .then(r => r.json())
      .then((d: Profile) => {
        setDbConnected(true);
        if (d && !(d as { message?: string }).message) {
          setPName(d.name || '');
          setPRole(d.role || '');
          setPBio(d.bio || '');
          setPCurrentBuilding(d.currentBuilding || '');
          setPLocation(d.location || '');
          setPOpenToWork(d.openToWork ?? true);
          setPEmail(d.email || '');
          setPLinkedin(d.linkedin || '');
          setPGithub(d.github || '');
          setPResume(d.resume || '');
        }
      })
      .catch(() => setDbConnected(false));

    fetch(`${API}/projects`)
      .then(r => r.json())
      .then((d: Project[]) => {
        if (Array.isArray(d)) setProjects(d);
      })
      .catch(() => setDbConnected(false));

    fetch(`${API}/states`)
      .then(r => r.json())
      .then((d: Stat[]) => {
        if (Array.isArray(d)) setStats(d.sort((a,b) => a.order - b.order));
      })
      .catch(() => setDbConnected(false));

    fetch(`${API}/workingtech`)
      .then(r => r.json())
      .then((d: WorkingTech[]) => {
        if (Array.isArray(d)) setWorkingTechs(d);
      })
      .catch(() => setDbConnected(false));
  }, [isLoggedIn]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  /* ── Login ── */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`${API}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (data.success) {
      setIsLoggedIn(true);
      localStorage.setItem('isLoggedIn', 'true');
    } else {
      notify('Access Denied', 'err');
    }
  };

  /* ── Projects ── */
  const resetProjectForm = () => {
    setTitle('');
    setDescription('');
    setTechs('');
    setGithub('');
    setDemo('');
    setStatus('finished');
    setEditProjectId(null);
    setShowProjectForm(false);
  };

  const handleEditClick = (p: Project) => {
    setEditProjectId(p._id);
    setTitle(p.title);
    setDescription(p.description || '');
    setTechs((p.technologies || []).join(', '));
    setGithub(p.githubLink || '');
    setDemo(p.demoLink || '');
    setStatus(p.status || 'finished');
    setShowProjectForm(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title,
      description,
      technologies: techs.split(',').map(t => t.trim()).filter(Boolean),
      githubLink: github,
      demoLink: demo,
      status
    };
    const url = editProjectId ? `${API}/projects/${editProjectId}` : `${API}/projects`;
    const method = editProjectId ? 'PUT' : 'POST';
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        notify(editProjectId ? 'Project updated!' : 'Project added!');
        setDbConnected(true);
        fetchData();
        resetProjectForm();
      } else {
        notify('Operation failed', 'err');
        setDbConnected(false);
      }
    } catch {
      notify('Network error', 'err');
      setDbConnected(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    try {
      const res = await fetch(`${API}/projects/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProjects(p => p.filter(x => x._id !== id));
        setDbConnected(true);
        notify('Project deleted');
      } else {
        notify('Delete failed', 'err');
        setDbConnected(false);
      }
    } catch {
      notify('Network error', 'err');
      setDbConnected(false);
    }
  };

  /* ── Profile ── */
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: pName,
      role: pRole,
      bio: pBio,
      currentBuilding: pCurrentBuilding,
      location: pLocation,
      openToWork: pOpenToWork,
      email: pEmail,
      linkedin: pLinkedin,
      github: pGithub,
      resume: pResume
    };
    try {
      const res = await fetch(`${API}/profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        notify('Profile synced!');
        setDbConnected(true);
        setIsEditingProfile(false);
        fetchData();
      } else {
        setDbConnected(false);
        const errorData = await res.json().catch(()=>({}));
        notify(`Sync failed: ${errorData.message || res.statusText}`, 'err');
      }
    } catch {
      notify('Network error', 'err');
      setDbConnected(false);
    }
  };

  /* ── Stats ── */
  const resetStatForm = () => {
    setSTarget(0);
    setSSuffix('');
    setSLabel('');
    setSSub('');
    setSColor('#00f0ff');
    setSIconName('git');
    setSRing(false);
    setSOrder(0);
    setEditStatId(null);
    setShowStatForm(false);
  };

  const handleEditStatClick = (s: Stat) => {
    setEditStatId(s._id);
    setSTarget(s.target);
    setSSuffix(s.suffix || '');
    setSLabel(s.label);
    setSSub(s.sub);
    setSColor(s.color);
    setSIconName(s.iconName);
    setSRing(s.ring);
    setSOrder(s.order);
    setShowStatForm(true);
  };

  const handleSaveStat = async (e: React.FormEvent) => {
    e.preventDefault();
    const payloadOrder = editStatId ? sOrder : stats.length;
    const payload = {
      target: sTarget,
      suffix: sSuffix,
      label: sLabel,
      sub: sSub,
      color: sColor,
      iconName: sIconName,
      ring: sRing,
      order: payloadOrder
    };
    const url = editStatId ? `${API}/states/${editStatId}` : `${API}/states`;
    const method = editStatId ? 'PUT' : 'POST';
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        notify(editStatId ? 'Metric updated!' : 'Metric recorded!');
        setDbConnected(true);
        fetchData();
        resetStatForm();
      } else {
        notify('Operation failed', 'err');
        setDbConnected(false);
      }
    } catch {
      notify('Network error', 'err');
      setDbConnected(false);
    }
  };

  const handleRestoreDefaults = async () => {
    if (!confirm('This will purge all current stats and re-initialize the registry. Proceed?')) return;
    try {
      const res = await fetch(`${API}/states/seed`, { method: 'POST' });
      if (res.ok) {
        notify('System metrics re-initialized!');
        setDbConnected(true);
        fetchData();
      } else {
        notify('Initialization failed', 'err');
        setDbConnected(false);
      }
    } catch {
      notify('Network error', 'err');
      setDbConnected(false);
    }
  };

  const handleMoveOrder = async (index: number, direction: 'up' | 'down', e: React.MouseEvent) => {
    e.stopPropagation();
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === stats.length - 1) return;

    const newStats = [...stats];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    const temp = newStats[index];
    newStats[index] = newStats[targetIndex];
    newStats[targetIndex] = temp;

    newStats.forEach((s, i) => {
      s.order = i;
    });

    const updates = newStats.map(s => ({ id: s._id, order: s.order }));
    setStats([...newStats]);

    try {
      const res = await fetch(`${API}/states/reorder`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ updates })
      });
      if (!res.ok) {
        notify('Reorder sync failed', 'err');
        setDbConnected(false);
        fetchData();
      } else {
        notify('Order updated', 'success');
        setDbConnected(true);
      }
    } catch {
      notify('Network error', 'err');
      setDbConnected(false);
      fetchData();
    }
  };

  const handleDeleteStat = async (id: string) => {
    try {
      const res = await fetch(`${API}/states/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setStats(s => s.filter(x => x._id !== id));
        setDbConnected(true);
        notify('Metric purged');
      } else {
        notify('Purge failed', 'err');
        setDbConnected(false);
      }
    } catch {
      notify('Network error', 'err');
      setDbConnected(false);
    }
  };

  /* ── WorkingTech Handlers ── */
  const resetTechForm = () => {
    setWtName('');
    setWtCategory('Backend');
    setWtIconName('');
    setWtColor('#818cf8');
    setEditTechId(null);
    setShowTechForm(false);
  };

  const handleEditTechClick = (t: WorkingTech) => {
    setEditTechId(t._id);
    setWtName(t.name);
    setWtCategory(t.category);
    setWtIconName(t.iconName);
    setWtColor(t.color);
    setShowTechForm(true);
  };

  const handleSaveTech = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: wtName,
      category: wtCategory,
      iconName: wtIconName,
      color: wtColor
    };
    const url = editTechId ? `${API}/workingtech/${editTechId}` : `${API}/workingtech`;
    const method = editTechId ? 'PUT' : 'POST';
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        notify(editTechId ? 'Tech updated!' : 'Tech added!');
        setDbConnected(true);
        fetchData();
        resetTechForm();
      } else {
        notify('Operation failed', 'err');
        setDbConnected(false);
      }
    } catch {
      notify('Network error', 'err');
      setDbConnected(false);
    }
  };

  const handleDeleteTech = async (id: string) => {
    try {
      const res = await fetch(`${API}/workingtech/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setWorkingTechs(wt => wt.filter(x => x._id !== id));
        setDbConnected(true);
        notify('Tech purged');
      } else {
        notify('Purge failed', 'err');
        setDbConnected(false);
      }
    } catch {
      notify('Network error', 'err');
      setDbConnected(false);
    }
  };

  const handleRestoreTechDefaults = async () => {
    if (!confirm('This will purge all current tech stack entries and re-initialize the registry. Proceed?')) return;
    try {
      const res = await fetch(`${API}/workingtech/seed`, { method: 'POST' });
      if (res.ok) {
        notify('Tech stack defaults restored!');
        setDbConnected(true);
        fetchData();
      } else {
        notify('Initialization failed', 'err');
        setDbConnected(false);
      }
    } catch {
      notify('Network error', 'err');
      setDbConnected(false);
    }
  };

  const handleMoveTechOrder = async (index: number, direction: 'up' | 'down', catTechs: WorkingTech[], e: React.MouseEvent) => {
    e.stopPropagation();
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === catTechs.length - 1) return;

    const newTechs = [...catTechs];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    const temp = newTechs[index];
    newTechs[index] = newTechs[targetIndex];
    newTechs[targetIndex] = temp;

    newTechs.forEach((t, i) => {
      t.order = i;
    });

    const updates = newTechs.map(t => ({ id: t._id, order: t.order }));

    // Optimistic UI update across the whole workingTechs array
    setWorkingTechs(prev => {
      const otherTechs = prev.filter(p => p.category !== catTechs[0].category);
      return [...otherTechs, ...newTechs].sort((a, b) => (a.order || 0) - (b.order || 0));
    });

    try {
      const res = await fetch(`${API}/workingtech/reorder`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ updates })
      });
      if (!res.ok) {
        notify('Reorder sync failed', 'err');
        setDbConnected(false);
        fetchData();
      } else {
        notify('Order updated', 'success');
        setDbConnected(true);
      }
    } catch {
      notify('Network error', 'err');
      setDbConnected(false);
      fetchData();
    }
  };

  /* ─────────────────────────────────────────
     LOGIN SCREEN
     ───────────────────────────────────────── */
  if (!isLoggedIn) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '2rem',
        position: 'relative',
        zIndex: 1
      }}>
        <AnimatePresence>{toast && <Toast key="t" msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}</AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ width: '100%', maxWidth: '420px' }}>

          <div className="glass-card" style={{ padding: '3.5rem 3rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  boxShadow: '0 10px 30px rgba(138,43,226,0.4), inset 0 0 10px rgba(255,255,255,0.5)'
                }}>
                <BsShieldLockFill size={32} color="white" />
              </motion.div>
              <h1 style={{ fontSize: '1.8rem', fontWeight: 900, fontFamily: 'var(--font-display)', letterSpacing: '-0.02em', marginBottom: '0.4rem', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>System Access</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Authenticate to initialize telemetry</p>
            </div>

            <form onSubmit={handleLogin} className="form-grid">
              <div className="field-group">
                <label className="field-label">Operator ID</label>
                <input type="text" placeholder="Username" required className="input-field" value={username}
                  onChange={e => setUsername(e.target.value)} />
              </div>
              <div className="field-group">
                <label className="field-label">Passcode</label>
                <input type="password" placeholder="••••••••" required className="input-field" value={password}
                  onChange={e => setPassword(e.target.value)} />
              </div>

              <motion.button
                type="submit"
                
                
                className="btn btn-primary"
                style={{ marginTop: '1rem', width: '100%', padding: '1rem' }}>
                <BsShieldLockFill size={16} /> Authenticate Session
              </motion.button>
            </form>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}
              onMouseOver={e => (e.currentTarget.style.color = 'var(--accent-cyan)')}
              onMouseOut={e => (e.currentTarget.style.color = 'var(--text-secondary)')}>
              ← Terminate Session & Return
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  /* ─────────────────────────────────────────
     DASHBOARD VIEW
     ───────────────────────────────────────── */
  const finishedCount = projects.filter(p => p.status === 'finished').length;
  const ongoingCount = projects.filter(p => p.status === 'ongoing').length;
  const plannedCount = projects.filter(p => p.status === 'planned').length;

  return (
    <div className="dashboard-layout">
      <AnimatePresence>{toast && <Toast key="t" msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}</AnimatePresence>

      {/* ═══ SIDEBAR ═══ */}
      <aside className="sidebar">
        <div style={{ padding: '2rem 1.5rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, var(--accent-magenta), var(--accent-purple))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 0 20px rgba(255,0,85,0.3)'
              }}>
              <Activity size={20} color="white" />
            </motion.div>
            <div>
              <p style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '-0.01em', color: 'var(--text-primary)' }}>Nexus Portal</p>
              <p style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>SYSTEM ACTIVE</p>
            </div>
          </div>
        </div>

        <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <p style={{
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            padding: '0 0.5rem',
            marginBottom: '0.8rem',
            fontWeight: 600
          }}>Registry Collections</p>

          {([
            { id: 'projects', label: 'Projects', icon: <HiCode size={18} />, count: projects.length },
            { id: 'profile', label: 'Profile', icon: <HiUser size={18} />, count: null },
            { id: 'stats', label: 'Telemetry', icon: <HiDatabase size={18} />, count: stats.length },
            { id: 'workingtech', label: 'Technologies', icon: <BsCodeSlash size={18} />, count: workingTechs.length },
          ] as const).map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                width: '100%',
                padding: '0.8rem 1rem',
                borderRadius: '8px',
                border: '1px solid transparent',
                cursor: 'pointer',
                textAlign: 'left',
                background: activeTab === tab.id ? 'rgba(0,113,227,0.08)' : 'transparent',
                color: activeTab === tab.id ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.95rem',
                fontWeight: activeTab === tab.id ? 700 : 500,
                transition: 'all 0.3s var(--ease-fluid)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseOver={e => {
                if (activeTab !== tab.id) {
                  e.currentTarget.style.background = 'rgba(0,0,0,0.03)';
                  e.currentTarget.style.color = '#fff';
                }
              }}
              onMouseOut={e => {
                if (activeTab !== tab.id) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}>
              {activeTab === tab.id && (
                <motion.div layoutId="activeTabIndicator"
                  style={{ position: 'absolute', left: 0, top: '10%', bottom: '10%', width: '3px', background: 'var(--accent-cyan)', borderRadius: '0 4px 4px 0', boxShadow: '0 0 10px var(--accent-cyan)' }} />
              )}
              <span style={{ display: 'flex', alignItems: 'center' }}>{tab.icon}</span>
              <span style={{ flex: 1 }}>{tab.label}</span>
              {tab.count !== null && (
                <span style={{
                  fontSize: '0.75rem',
                  background: activeTab === tab.id ? 'var(--accent-cyan)' : 'rgba(0,0,0,0.1)',
                  color: activeTab === tab.id ? '#000' : 'var(--text-secondary)',
                  padding: '0.15rem 0.5rem',
                  borderRadius: '10px',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700
                }}>{tab.count}</span>
              )}
            </button>
          ))}
        </nav>

        <div style={{ padding: '1.5rem', borderTop: '1px dashed rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <p style={{
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: '0.25rem',
            fontWeight: 600
          }}>Deploy Status</p>
          {[
            { label: 'Finished', val: finishedCount, color: 'var(--success-color)' },
            { label: 'Ongoing', val: ongoingCount, color: 'var(--accent-cyan)' },
            { label: 'Planned', val: plannedCount, color: 'var(--warning-color)' },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
              <span style={{ fontWeight: 800, color: s.color, fontFamily: 'var(--font-mono)', textShadow: `0 0 8px ${s.color}80` }}>{s.val}</span>
            </div>
          ))}
        </div>

        <div style={{ padding: '1.5rem', borderTop: '1px solid rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <Link to="/"
            style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem', borderRadius: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600, transition: 'all 0.3s' }}
            onMouseOver={e => {
              e.currentTarget.style.background = 'rgba(0,0,0,0.03)';
              e.currentTarget.style.color = '#fff';
            }}
            onMouseOut={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--text-secondary)';
            }}>
            <HiEye size={18} /> View Frontend
          </Link>
          <button onClick={() => { setIsLoggedIn(false); localStorage.removeItem('isLoggedIn'); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.8rem',
              padding: '0.8rem',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              background: 'transparent',
              color: 'var(--danger-color)',
              fontSize: '0.9rem',
              fontWeight: 600,
              textAlign: 'left',
              transition: 'all 0.3s',
              width: '100%'
            }}
            onMouseOver={e => { e.currentTarget.style.background = 'var(--danger-color)'; e.currentTarget.style.boxShadow = '0 0 15px rgba(255,51,102,0.2)' }}
            onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.boxShadow = 'none' }}>
            <HiLogout size={18} /> Terminate Link
          </button>
        </div>
      </aside>

      {/* ═══ WORKSPACE ═══ */}
      <main className="workspace">
        <header className="workspace-header">
          <div>
            <motion.h2
              key={activeTab}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: 'var(--font-display)', textTransform: 'capitalize', letterSpacing: '0.02em', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
              {activeTab} Registry
            </motion.h2>
          </div>

          <div className="status-indicator">
            <HiDatabase size={14} style={{ color: dbConnected ? 'var(--success-color)' : 'var(--danger-color)' }} />
            <span style={{ color: 'var(--text-secondary)' }}>MongoDB // <span style={{ color: 'var(--text-primary)' }}>{dbConnected ? 'SYNCED' : 'OFFLINE'}</span></span>
            <span className={`status-dot ${dbConnected ? 'online' : 'offline'}`} />
          </div>
        </header>

        <div className="workspace-canvas">
          <AnimatePresence mode="wait">

            {/* ══════════════ PROJECTS TAB ══════════════ */}
            {activeTab === 'projects' && (
              <motion.div key="projects"
                initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.98 }}
                animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0, filter: 'blur(10px)', scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className={showProjectForm ? "split-layout-reverse" : ""}>

                {/* Left Column: Grid List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--text-primary)', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>Active Nodes</h3>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.85rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', background: 'rgba(0,113,227,0.1)', padding: '0.3rem 0.8rem', borderRadius: '8px', border: '1px solid rgba(0,240,255,0.3)' }}>
                        {projects.length} RECORDS
                      </span>
                      {!showProjectForm && (
                        <motion.button   onClick={() => { resetProjectForm(); setShowProjectForm(true); }} className="btn btn-primary btn-sm">
                          <HiPlus size={14} /> Add Project
                        </motion.button>
                      )}
                    </div>
                  </div>

                  {projects.length === 0 ? (
                    <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card" style={{ padding: '5rem 2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                      <HiCode size={48} style={{ margin: '0 auto 1.5rem', opacity: 0.2 }} />
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem' }}>No telemetry data found.</p>
                    </motion.div>
                  ) : (
                    <motion.div key="list" variants={staggerContainer} initial="hidden" animate="show" className="list-grid-compact">
                      <AnimatePresence>
                        {projects.map((p) => (
                          <motion.div
                            key={p._id}
                            variants={staggerItem}
                            exit={{ opacity: 0, scale: 0.9, filter: 'blur(5px)' }}
                            layout
                            className={`list-item-card compact ${editProjectId === p._id ? 'active' : ''}`}
                            onClick={() => handleEditClick(p)}>
                            <div className="list-item-header">
                              <div className="list-item-info">
                                <div className="list-item-icon-wrapper" style={{ height: '36px', width: '36px' }}>
                                  <FaGithub size={18} />
                                </div>
                                <div>
                                  <h4 className="list-item-title" style={{ fontSize: '1rem' }}>{p.title}</h4>
                                  <StatusBadge status={p.status || 'finished'} />
                                </div>
                              </div>

                              <div className="list-item-actions" onClick={e => e.stopPropagation()}>
                                <motion.button   onClick={() => handleEditClick(p)} className="action-icon-btn" aria-label={`Edit project ${p.title}`}
                                  style={{ color: 'var(--accent-cyan)' }}>
                                  <HiPencil size={12} />
                                </motion.button>
                                <motion.button   onClick={() => handleDeleteProject(p._id)} className="action-icon-btn" aria-label={`Delete project ${p.title}`}
                                  style={{ color: 'var(--danger-color)', background: 'var(--danger-color)' }}>
                                  <HiTrash size={12} />
                                </motion.button>
                              </div>
                            </div>

                            {p.description && (
                              <p style={{
                                fontSize: '0.85rem',
                                color: 'var(--text-secondary)',
                                margin: '0.75rem 0',
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                lineHeight: 1.5
                              }}>
                                {p.description}
                              </p>
                            )}

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto' }}>
                              {(p.technologies || []).slice(0, 3).map((t: string, j: number) => (
                                <span key={j} style={{
                                  fontSize: '0.7rem',
                                  padding: '0.15rem 0.5rem',
                                  borderRadius: '6px',
                                  background: 'rgba(0,0,0,0.05)',
                                  border: '1px solid rgba(0,0,0,0.1)',
                                  color: 'var(--text-primary)',
                                  fontFamily: 'var(--font-mono)'
                                }}>
                                  {t}
                                </span>
                              ))}
                              {(p.technologies || []).length > 3 && (
                                <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', borderRadius: '6px', color: 'var(--accent-magenta)', fontFamily: 'var(--font-mono)', background: 'rgba(255,0,85,0.1)' }}>
                                  +{(p.technologies || []).length - 3}
                                </span>
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </motion.div>
                  )}
                </div>

                {/* Right Column: Form (Toggled) */}
                {showProjectForm && (
                  <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ ...SPRING_TRANSITION }}>
                    <div className="card-header">
                      <div>
                        <h3 className="card-title">
                          {editProjectId ? <HiPencil size={18} color="var(--accent-cyan)" /> : <HiPlus size={18} color="var(--accent-cyan)" />}
                          {editProjectId ? 'Edit Project Data' : 'Initialize Project'}
                        </h3>
                        <p className="card-subtitle">{editProjectId ? 'Modify existing telemetry' : 'Publish new system node'}</p>
                      </div>
                      <button onClick={resetProjectForm} className="btn btn-secondary btn-sm" style={{ color: 'var(--danger-color)' }}>
                        <HiX size={14} /> Abort
                      </button>
                    </div>

                    <form onSubmit={handleSaveProject} className="form-grid">
                      <div className="field-group">
                        <label className="field-label">Project Title</label>
                        <input type="text" placeholder="e.g. Nexus Dashboard" required className="input-field" value={title} onChange={e => setTitle(e.target.value)} />
                      </div>
                      <div className="field-group">
                        <label className="field-label">Tech Stack (comma separated)</label>
                        <input type="text" placeholder="e.g. React, Three.js, Node" required className="input-field" value={techs} onChange={e => setTechs(e.target.value)} />
                      </div>
                      <div className="field-group">
                        <label className="field-label">Source Node (GitHub)</label>
                        <input type="text" placeholder="https://github.com/..." className="input-field" value={github} onChange={e => setGithub(e.target.value)} />
                      </div>
                      <div className="field-group">
                        <label className="field-label">Live Link (Demo)</label>
                        <input type="text" placeholder="https://..." className="input-field" value={demo} onChange={e => setDemo(e.target.value)} />
                      </div>
                      <div className="field-group">
                        <label className="field-label">Deployment Status</label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.8rem' }}>
                          {([
                            { id: 'finished', label: 'Finished' },
                            { id: 'ongoing', label: 'Ongoing' },
                            { id: 'planned', label: 'Planned' }
                          ] as const).map(s => (
                            <button type="button" key={s.id} onClick={() => setStatus(s.id)}
                              className="btn btn-secondary btn-sm"
                              style={{
                                borderColor: status === s.id ? 'var(--accent-cyan)' : 'var(--border-glass)',
                                background: status === s.id ? 'rgba(0,113,227,0.1)' : 'transparent',
                                color: status === s.id ? '#fff' : 'var(--text-secondary)',
                                boxShadow: status === s.id ? '0 0 15px rgba(0,240,255,0.2)' : 'none'
                              }}>
                              {s.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="field-group">
                        <label className="field-label">System Description</label>
                        <textarea placeholder="Outline the architecture and functionality..." required className="input-field" value={description} onChange={e => setDescription(e.target.value)} />
                      </div>

                      <motion.button
                        type="submit"
                        
                        
                        className="btn btn-primary"
                        style={{ marginTop: '1rem', padding: '1rem' }}>
                        {editProjectId ? <HiCheck size={18} /> : <HiPlus size={18} />}
                        {editProjectId ? 'Sync Data' : 'Execute Publish'}
                      </motion.button>
                    </form>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* ══════════════ PROFILE TAB ══════════════ */}
            {activeTab === 'profile' && (
              <motion.div key="profile"
                initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.98 }}
                animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0, filter: 'blur(10px)', scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="split-layout">

                {/* Left Column: Card Preview */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--text-primary)', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>Holographic Identity</h3>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, ...SPRING_TRANSITION }}
                    className="profile-preview">
                    <div className="profile-preview-banner">
                      <div className="profile-preview-avatar">
                        {(pName || 'Britto').charAt(0).toUpperCase()}
                      </div>
                    </div>

                    <div className="profile-preview-body">
                      <div className="profile-preview-name">
                        {pName || 'Britto'}
                        {pOpenToWork && (
                          <span className="badge badge-finished" style={{ fontSize: '0.65rem', padding: '0.2rem 0.6rem' }}>
                            <span style={{width: '6px', height: '6px', borderRadius:'50%', background:'currentColor', boxShadow: '0 0 10px currentColor'}}/>
                            Available
                          </span>
                        )}
                      </div>
                      <div className="profile-preview-role">{pRole || 'Software Developer'}</div>
                      <p className="profile-preview-bio">
                        {(pBio || 'Awaiting profile initialization sequence...').split('\n').map((line, i) => (
                          <span key={i} style={{ display: 'block', marginBottom: '0.5rem' }}>{line}</span>
                        ))}
                      </p>

                      <div className="profile-preview-meta">
                        {pLocation && (
                          <div className="profile-preview-meta-item">
                            <span style={{ fontSize: '14px' }}>📍</span>
                            <span>{pLocation}</span>
                          </div>
                        )}
                        {pCurrentBuilding && (
                          <div className="profile-preview-meta-item">
                            <span style={{ fontSize: '14px' }}>⚙️</span>
                            <span>Project: {pCurrentBuilding}</span>
                          </div>
                        )}
                      </div>

                      <div className="profile-preview-socials">
                        {pEmail && (
                          <a href={`mailto:${pEmail}`} className="profile-preview-social-btn" aria-label="Email">
                            <MdEmail size={18} />
                          </a>
                        )}
                        {pGithub && (
                          <a href={pGithub} target="_blank" rel="noreferrer" className="profile-preview-social-btn" aria-label="GitHub">
                            <FaGithub size={18} />
                          </a>
                        )}
                        {pLinkedin && (
                          <a href={pLinkedin} target="_blank" rel="noreferrer" className="profile-preview-social-btn" aria-label="LinkedIn">
                            <FaLinkedin size={18} />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Right Column: Form */}
                <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...SPRING_TRANSITION }}>
                  <div className="card-header">
                    <div>
                      <h3 className="card-title">
                        <HiUser size={18} color="var(--accent-purple)" />
                        Identity Matrix
                      </h3>
                      <p className="card-subtitle">Calibrate personal attributes and comms channels</p>
                    </div>
                    {!isEditingProfile ? (
                      <motion.button   onClick={() => setIsEditingProfile(true)} className="btn btn-primary btn-sm">
                        <HiPencil size={14} /> Unlock Editor
                      </motion.button>
                    ) : (
                      <motion.button   onClick={() => setIsEditingProfile(false)} className="btn btn-secondary btn-sm" style={{color: 'var(--warning-color)'}}>
                        <HiX size={14} /> Lock & Discard
                      </motion.button>
                    )}
                  </div>

                  <form onSubmit={handleUpdateProfile} className="form-grid">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <div className="field-group">
                        <label className="field-label">Designation (Name)</label>
                        <input type="text" placeholder="e.g. Britto" disabled={!isEditingProfile} className="input-field" value={pName} onChange={e => setPName(e.target.value)} />
                      </div>
                      <div className="field-group">
                        <label className="field-label">Specialization (Role)</label>
                        <input type="text" placeholder="e.g. Software Developer" disabled={!isEditingProfile} className="input-field" value={pRole} onChange={e => setPRole(e.target.value)} />
                      </div>
                    </div>

                    <div className="field-group">
                      <label className="field-label">Biography Data</label>
                      <textarea placeholder="Describe your operational history..." disabled={!isEditingProfile} className="input-field" value={pBio} onChange={e => setPBio(e.target.value)} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <div className="field-group">
                        <label className="field-label">Coordinates (Location)</label>
                        <input type="text" placeholder="City, Sector" disabled={!isEditingProfile} className="input-field" value={pLocation} onChange={e => setPLocation(e.target.value)} />
                      </div>
                      <div className="field-group">
                        <label className="field-label">Current Objective</label>
                        <input type="text" placeholder="What are you building?" disabled={!isEditingProfile} className="input-field" value={pCurrentBuilding} onChange={e => setPCurrentBuilding(e.target.value)} />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <div className="field-group">
                        <label className="field-label">Comms (Email)</label>
                        <input type="email" placeholder="public-email@domain.com" disabled={!isEditingProfile} className="input-field" value={pEmail} onChange={e => setPEmail(e.target.value)} />
                      </div>
                      <div className="field-group">
                        <label className="field-label">Data Crystal (Resume URI)</label>
                        <input type="text" placeholder="https://..." disabled={!isEditingProfile} className="input-field" value={pResume} onChange={e => setPResume(e.target.value)} />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <div className="field-group">
                        <label className="field-label">GitHub Node</label>
                        <input type="text" placeholder="https://github.com/..." disabled={!isEditingProfile} className="input-field" value={pGithub} onChange={e => setPGithub(e.target.value)} />
                      </div>
                      <div className="field-group">
                        <label className="field-label">LinkedIn Node</label>
                        <input type="text" placeholder="https://linkedin.com/in/..." disabled={!isEditingProfile} className="input-field" value={pLinkedin} onChange={e => setPLinkedin(e.target.value)} />
                      </div>
                    </div>

                    <div className="field-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '1rem', padding: '1rem 0' }}>
                      <input type="checkbox" id="openToWork" disabled={!isEditingProfile} checked={pOpenToWork} onChange={e => setPOpenToWork(e.target.checked)}
                        style={{ height: '20px', width: '20px', accentColor: 'var(--accent-cyan)', cursor: isEditingProfile ? 'pointer' : 'not-allowed' }} />
                      <label htmlFor="openToWork" style={{ fontWeight: 600, color: 'var(--text-primary)', cursor: isEditingProfile ? 'pointer' : 'not-allowed', fontSize: '1rem' }}>
                        Broadcast "Open for Opportunities" signal
                      </label>
                    </div>

                    <motion.button
                      type="submit"
                      disabled={!isEditingProfile}
                      whileHover={isEditingProfile ? { scale: 1.02 } : {}}
                      whileTap={isEditingProfile ? { scale: 0.98 } : {}}
                      className="btn btn-success"
                      style={{ marginTop: '0.5rem', padding: '1rem' }}>
                      <HiCheck size={18} /> Commity Identity Changes
                    </motion.button>
                  </form>
                </motion.div>
              </motion.div>
            )}

            {/* ══════════════ STATS TAB ══════════════ */}
            {activeTab === 'stats' && (
              <motion.div key="stats"
                initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.98 }}
                animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0, filter: 'blur(10px)', scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className={showStatForm ? "split-layout-reverse" : ""}>

                {/* Left Column: List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--text-primary)', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>Telemetry Streams</h3>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <motion.button   onClick={handleRestoreDefaults} className="btn btn-secondary btn-sm" style={{ color: 'var(--warning-color)' }}>
                        <HiRefresh size={14} /> Flash Defaults
                      </motion.button>
                      <span style={{
                        fontSize: '0.85rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--accent-magenta)',
                        background: 'rgba(255,0,85,0.1)',
                        padding: '0.3rem 0.8rem',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,0,85,0.3)',
                        display: 'inline-flex',
                        alignItems: 'center'
                      }}>
                        {stats.length} FEEDS
                      </span>
                      {!showStatForm && (
                        <motion.button   onClick={() => { resetStatForm(); setShowStatForm(true); }} className="btn btn-primary btn-sm">
                          <HiPlus size={14} /> Add Metric
                        </motion.button>
                      )}
                    </div>
                  </div>

                  {stats.length === 0 ? (
                    <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card" style={{ padding: '5rem 2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                      <HiDatabase size={48} style={{ margin: '0 auto 1.5rem', opacity: 0.2 }} />
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem' }}>Telemetry array is empty. Flash defaults to rebuild.</p>
                    </motion.div>
                  ) : (
                    <motion.div key="list" variants={staggerContainer} initial="hidden" animate="show" className="list-grid-compact">
                      <AnimatePresence>
                        {stats.map((s, i) => (
                          <motion.div
                            key={s._id}
                            variants={staggerItem}
                            exit={{ opacity: 0, scale: 0.9, filter: 'blur(5px)' }}
                            layout
                            className={`list-item-card compact ${editStatId === s._id ? 'active' : ''}`}
                            onClick={() => handleEditStatClick(s)}>
                            <div className="list-item-header">
                              <div className="list-item-info">
                                <div className="list-item-icon-wrapper" style={{ height: '36px', width: '36px', backgroundColor: `${s.color}20`, color: s.color, borderColor: `${s.color}50`, boxShadow: `0 0 15px ${s.color}30` }}>
                                  {s.iconName === 'git' && <SiGit size={18} />}
                                  {s.iconName === 'code' && <BsCodeSlash size={18} />}
                                  {s.iconName === 'github' && <FaGithub size={18} />}
                                  {s.iconName === 'activity' && <Activity size={18} />}
                                  {s.iconName === 'database' && <HiDatabase size={18} />}
                                  {s.iconName === 'android' && <SiAndroid size={18} />}
                                </div>
                                <div>
                                  <h4 className="list-item-title" style={{ fontSize: '1rem' }}>{s.label}</h4>
                                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: s.color, fontWeight: 800, textShadow: `0 0 10px ${s.color}80` }}>
                                    {s.target}{s.suffix}
                                  </span>
                                </div>
                              </div>

                              <div className="list-item-actions" onClick={e => e.stopPropagation()}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', marginRight: '0.25rem' }}>
                                  <motion.button   onClick={(e) => handleMoveOrder(i, 'up', e)} disabled={i === 0} aria-label={`Move ${s.label} up`}
                                    style={{
                                      width: '20px',
                                      height: '12px',
                                      border: 'none',
                                      background: 'rgba(0,0,0,0.05)',
                                      color: i === 0 ? 'rgba(0,0,0,0.1)' : '#fff',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      cursor: i === 0 ? 'not-allowed' : 'pointer',
                                      borderRadius: '4px'
                                    }}>
                                    <HiArrowUp size={8} />
                                  </motion.button>
                                  <motion.button   onClick={(e) => handleMoveOrder(i, 'down', e)} disabled={i === stats.length - 1} aria-label={`Move ${s.label} down`}
                                    style={{
                                      width: '20px',
                                      height: '12px',
                                      border: 'none',
                                      background: 'rgba(0,0,0,0.05)',
                                      color: i === stats.length - 1 ? 'rgba(0,0,0,0.1)' : '#fff',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      cursor: i === stats.length - 1 ? 'not-allowed' : 'pointer',
                                      borderRadius: '4px'
                                    }}>
                                    <HiArrowDown size={8} />
                                  </motion.button>
                                </div>

                                <motion.button   onClick={() => handleDeleteStat(s._id)} className="action-icon-btn" aria-label={`Delete ${s.label}`}
                                  style={{ color: 'var(--danger-color)', background: 'var(--danger-color)' }}>
                                  <HiTrash size={12} />
                                </motion.button>
                              </div>
                            </div>

                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.75rem', lineHeight: 1.5 }}>
                              {s.sub}
                            </p>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </motion.div>
                  )}
                </div>

                {/* Right Column: Form (Toggled) */}
                {showStatForm && (
                  <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ ...SPRING_TRANSITION }}>
                    <div className="card-header">
                      <div>
                        <h3 className="card-title">
                          {editStatId ? <HiPencil size={18} color="var(--accent-magenta)" /> : <HiPlus size={18} color="var(--accent-magenta)" />}
                          {editStatId ? 'Configure Telemetry' : 'Deploy Telemetry'}
                        </h3>
                        <p className="card-subtitle">{editStatId ? 'Modify data point parameters' : 'Establish new monitoring metric'}</p>
                      </div>
                      <button onClick={resetStatForm} className="btn btn-secondary btn-sm" style={{ color: 'var(--danger-color)' }}>
                        <HiX size={14} /> Abort
                      </button>
                    </div>

                    <form onSubmit={handleSaveStat} className="form-grid">
                      <div className="field-group">
                        <label className="field-label">Metric Label</label>
                        <input type="text" placeholder="e.g. Commits Pushed" required className="input-field" value={sLabel} onChange={e => setSLabel(e.target.value)} />
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="field-group">
                          <label className="field-label">Target Value</label>
                          <input type="number" placeholder="500" required className="input-field" value={sTarget || ''} onChange={e => setSTarget(Number(e.target.value))} />
                        </div>
                        <div className="field-group">
                          <label className="field-label">Suffix Modifier</label>
                          <input type="text" placeholder="e.g. +, k, %" className="input-field" value={sSuffix} onChange={e => setSSuffix(e.target.value)} />
                        </div>
                      </div>

                      <div className="field-group">
                        <label className="field-label">Subtext / Summary</label>
                        <input type="text" placeholder="e.g. Code changes since 2025" required className="input-field" value={sSub} onChange={e => setSSub(e.target.value)} />
                      </div>

                      <div className="field-group">
                        <label className="field-label">Aesthetic Accent</label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                          {['#00f0ff', '#00ff88', '#ff0055', '#8a2be2', '#ffaa00', '#ffffff'].map(c => (
                            <button type="button" key={c} onClick={() => setSColor(c)}
                              className={`color-dot-btn ${sColor === c ? 'active' : ''}`}
                              style={{ backgroundColor: c, boxShadow: sColor === c ? `0 0 15px ${c}` : 'none' }} />
                          ))}
                          <input type="color" value={sColor} onChange={e => setSColor(e.target.value)}
                            style={{
                              width: '40px',
                              height: '40px',
                              border: '2px solid rgba(0,0,0,0.1)',
                              borderRadius: '50%',
                              cursor: 'pointer',
                              background: 'transparent',
                              padding: 0,
                              overflow: 'hidden'
                            }} />
                        </div>
                      </div>

                      <div className="field-group">
                        <label className="field-label">Visual Icon</label>
                        <div className="selection-grid">
                          {[
                            { id: 'git', icon: <SiGit size={20} /> },
                            { id: 'code', icon: <BsCodeSlash size={20} /> },
                            { id: 'github', icon: <FaGithub size={20} /> },
                            { id: 'activity', icon: <Activity size={20} /> },
                            { id: 'database', icon: <HiDatabase size={20} /> },
                            { id: 'android', icon: <SiAndroid size={20} /> },
                          ].map(ic => (
                            <button type="button" key={ic.id} onClick={() => setSIconName(ic.id)}
                              className={`icon-select-btn ${sIconName === ic.id ? 'active' : ''}`}>
                              {ic.icon}
                            </button>
                          ))}
                        </div>
                      </div>

                      <motion.button
                        type="submit"
                        
                        
                        className="btn btn-primary"
                        style={{ marginTop: '1rem', padding: '1rem' }}>
                        {editStatId ? <HiCheck size={18} /> : <HiPlus size={18} />}
                        {editStatId ? 'Lock Metric' : 'Deploy Metric'}
                      </motion.button>
                    </form>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* ══════════════ WORKING TECH TAB ══════════════ */}
            {activeTab === 'workingtech' && (
              <motion.div key="workingtech"
                initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.98 }}
                animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0, filter: 'blur(10px)', scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className={showTechForm ? "split-layout-reverse" : ""}>

                {/* Left Column: Grid List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--text-primary)', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>Working Technologies</h3>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <motion.button   onClick={handleRestoreTechDefaults} className="btn btn-secondary btn-sm" style={{ color: 'var(--warning-color)' }}>
                        <HiRefresh size={14} /> Flash Defaults
                      </motion.button>
                      <span style={{ fontSize: '0.85rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', background: 'rgba(0,113,227,0.1)', padding: '0.3rem 0.8rem', borderRadius: '8px', border: '1px solid rgba(0,240,255,0.3)' }}>
                        {workingTechs.length} RECORDS
                      </span>
                      {!showTechForm && (
                        <motion.button   onClick={() => { resetTechForm(); setShowTechForm(true); }} className="btn btn-primary btn-sm">
                          <HiPlus size={14} /> Add Tech
                        </motion.button>
                      )}
                    </div>
                  </div>

                  {workingTechs.length === 0 ? (
                    <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card" style={{ padding: '5rem 2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                      <BsCodeSlash size={48} style={{ margin: '0 auto 1.5rem', opacity: 0.2 }} />
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem' }}>No working tech data found.</p>
                    </motion.div>
                  ) : (
                    <motion.div key="list" variants={staggerContainer} initial="hidden" animate="show" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
                      {['Backend', 'Android', 'Data & Tools'].map(cat => (
                        <div key={cat} style={{ background: 'rgba(0,0,0,0.02)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.05)' }}>
                          <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(0,0,0,0.1)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{cat}</h4>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            <AnimatePresence>
                              {workingTechs.filter(t => t.category === cat).map((t, index, catTechs) => (
                                <motion.div
                                  key={t._id}
                                  variants={staggerItem}
                                  exit={{ opacity: 0, scale: 0.9, filter: 'blur(5px)' }}
                                  layout
                                  className={`list-item-card compact ${editTechId === t._id ? 'active' : ''}`}
                                  onClick={() => handleEditTechClick(t)}>
                                  <div className="list-item-header">
                                    <div className="list-item-info" style={{ overflow: 'hidden' }}>
                                      <div className="list-item-icon-wrapper" style={{ flexShrink: 0, height: '36px', width: '36px', backgroundColor: `${t.color}20`, color: t.color, borderColor: `${t.color}50`, boxShadow: `0 0 15px ${t.color}30` }}>
                                        {getIcon(t.iconName, 18)}
                                      </div>
                                      <div style={{ minWidth: 0, overflow: 'hidden' }}>
                                        <h4 className="list-item-title" style={{ fontSize: '1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.name}</h4>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{t.iconName}</span>
                                      </div>
                                    </div>

                                    <div className="list-item-actions" style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem', background: 'var(--bg-glass)', padding: '0.4rem', borderRadius: '8px' }} onClick={e => e.stopPropagation()}>
                                      <motion.button   onClick={(e) => handleMoveTechOrder(index, 'up', catTechs, e)} disabled={index === 0} aria-label={`Move up`}
                                        style={{ width: '22px', height: '16px', border: 'none', background: 'transparent', color: index === 0 ? 'rgba(0,0,0,0.1)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: index === 0 ? 'not-allowed' : 'pointer' }}>
                                        <HiArrowUp size={10} />
                                      </motion.button>
                                      
                                      <motion.button   onClick={(e) => handleMoveTechOrder(index, 'down', catTechs, e)} disabled={index === catTechs.length - 1} aria-label={`Move down`}
                                        style={{ width: '22px', height: '16px', border: 'none', background: 'transparent', color: index === catTechs.length - 1 ? 'rgba(0,0,0,0.1)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: index === catTechs.length - 1 ? 'not-allowed' : 'pointer' }}>
                                        <HiArrowDown size={10} />
                                      </motion.button>

                                      <div style={{ width: '100%', height: '1px', background: 'rgba(0,0,0,0.05)', margin: '0.1rem 0' }} />

                                      <motion.button   onClick={() => handleEditTechClick(t)} className="action-icon-btn" aria-label={`Edit ${t.name}`} style={{ color: 'var(--accent-cyan)' }}>
                                        <HiPencil size={12} />
                                      </motion.button>
                                      
                                      <motion.button   onClick={() => handleDeleteTech(t._id)} className="action-icon-btn" aria-label={`Delete ${t.name}`} style={{ color: 'var(--danger-color)' }}>
                                        <HiTrash size={12} />
                                      </motion.button>
                                    </div>
                                  </div>
                                </motion.div>
                              ))}
                            </AnimatePresence>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </div>

                {/* Right Column: Form (Toggled) */}
                {showTechForm && (
                  <motion.div className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ ...SPRING_TRANSITION }}>
                    <div className="card-header">
                      <div>
                        <h3 className="card-title">
                          {editTechId ? <HiPencil size={18} color="var(--accent-magenta)" /> : <HiPlus size={18} color="var(--accent-magenta)" />}
                          {editTechId ? 'Edit Tech' : 'Add Tech'}
                        </h3>
                      </div>
                      <button onClick={resetTechForm} className="btn btn-secondary btn-sm" style={{ color: 'var(--danger-color)' }}>
                        <HiX size={14} /> Close
                      </button>
                    </div>

                    <form onSubmit={handleSaveTech} className="form-grid">
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="field-group">
                          <label className="field-label">Tech Name</label>
                          <input type="text" placeholder="e.g. React" required className="input-field" value={wtName} onChange={e => setWtName(e.target.value)} />
                        </div>

                        <div className="field-group">
                          <label className="field-label">Category Allocation</label>
                          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {['Backend', 'Android', 'Data & Tools'].map(cat => (
                              <button
                                type="button"
                                key={cat}
                                onClick={() => setWtCategory(cat as 'Backend'|'Android'|'Data & Tools')}
                                style={{
                                  padding: '0.6rem 0.5rem',
                                  borderRadius: '8px',
                                  border: wtCategory === cat ? '1px solid var(--accent-cyan)' : '1px solid rgba(0,0,0,0.1)',
                                  background: wtCategory === cat ? 'rgba(0,113,227,0.1)' : 'rgba(0,0,0,0.02)',
                                  color: wtCategory === cat ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                                  fontSize: '0.85rem',
                                  fontWeight: wtCategory === cat ? 700 : 500,
                                  cursor: 'pointer',
                                  transition: 'all 0.2s',
                                  flex: 1,
                                  textAlign: 'center'
                                }}>
                                {cat}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="field-group">
                        <label className="field-label">Aesthetic Accent</label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                          {['#60a5fa', '#34d399', '#fcd34d', '#f472b6', '#a78bfa', '#ffffff'].map(c => (
                            <button type="button" key={c} onClick={() => setWtColor(c)}
                              className={`color-dot-btn ${wtColor === c ? 'active' : ''}`}
                              style={{ backgroundColor: c, boxShadow: wtColor === c ? `0 0 15px ${c}` : 'none' }} />
                          ))}
                          <input type="color" value={wtColor} onChange={e => setWtColor(e.target.value)}
                            style={{
                              width: '40px',
                              height: '40px',
                              border: '2px solid rgba(0,0,0,0.1)',
                              borderRadius: '50%',
                              cursor: 'pointer',
                              background: 'transparent',
                              padding: 0,
                              overflow: 'hidden'
                            }} />
                        </div>
                      </div>

                      <div className="field-group">
                        <label className="field-label">Visual Icon Selector</label>
                        <div className="selection-grid" style={{ marginBottom: '0.8rem' }}>
                          {[
                            'react', 'node', 'database', 'android', 'git', 'github'
                          ].map(ic => (
                            <button type="button" key={ic} onClick={() => setWtIconName(ic)}
                              className={`icon-select-btn ${wtIconName === ic ? 'active' : ''}`}>
                              {getIcon(ic, 20)}
                            </button>
                          ))}
                        </div>
                        <input type="text" placeholder="Or type icon name (e.g. aws, python)" required className="input-field" value={wtIconName} onChange={e => setWtIconName(e.target.value)} />
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                          Other names: java, springboot, docker, swagger, postgresql, aws, firebase, tailwind...
                        </p>
                      </div>

                      <motion.button type="submit"   className="btn btn-primary" style={{ marginTop: '1rem', padding: '1rem' }}>
                        {editTechId ? <HiCheck size={18} /> : <HiPlus size={18} />}
                        {editTechId ? 'Update Tech' : 'Save Tech'}
                      </motion.button>
                    </form>
                  </motion.div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Admin;
