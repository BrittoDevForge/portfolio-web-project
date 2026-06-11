const fs = require('fs');
let code = fs.readFileSync('src/pages/Admin.tsx', 'utf-8');

// 1. Change initial tab
code = code.replace(
  /useState\<'projects' \| 'profile' \| 'stats' \| 'workingtech'\>\('projects'\)/,
  "useState<'projects' | 'profile' | 'stats' | 'workingtech'>('profile')"
);

// 2. Change tab order
const oldTabs = `            {([
              { id: 'projects', label: 'Projects', icon: <HiCode size={18} />, count: projects.length },
              { id: 'profile', label: 'Profile', icon: <HiUser size={18} />, count: null },
              { id: 'stats', label: 'Telemetry', icon: <HiDatabase size={18} />, count: stats.length },
              { id: 'workingtech', label: 'Technologies', icon: <BsCodeSlash size={18} />, count: workingTechs.length },
            ] as const)`;

const newTabs = `            {([
              { id: 'profile', label: 'Profile', icon: <HiUser size={18} />, count: null },
              { id: 'workingtech', label: 'Technologies', icon: <BsCodeSlash size={18} />, count: workingTechs.length },
              { id: 'stats', label: 'Telemetry', icon: <HiDatabase size={18} />, count: stats.length },
              { id: 'projects', label: 'Projects', icon: <HiCode size={18} />, count: projects.length },
            ] as const)`;

code = code.replace(oldTabs, newTabs);

// 3. Remove hover scaling
code = code.replace(/whileHover=\{\{ scale: [0-9.]+ \}\}/g, '');
code = code.replace(/whileTap=\{\{ scale: [0-9.]+ \}\}/g, '');

// 4. Change inline color usages
code = code.replace(/color: '#fff'/g, "color: 'var(--text-primary)'");
code = code.replace(/color: '#ffffff'/g, "color: 'var(--text-primary)'");
code = code.replace(/rgba\(255,255,255,0\.02\)/g, 'rgba(0,0,0,0.02)');
code = code.replace(/rgba\(255,255,255,0\.03\)/g, 'rgba(0,0,0,0.03)');
code = code.replace(/rgba\(255,255,255,0\.05\)/g, 'rgba(0,0,0,0.05)');
code = code.replace(/rgba\(255,255,255,0\.1\)/g, 'rgba(0,0,0,0.1)');
code = code.replace(/rgba\(0,240,255,0\.1\)/g, 'rgba(0,113,227,0.1)');
code = code.replace(/rgba\(0,240,255,0\.03\)/g, 'rgba(0,113,227,0.03)');
code = code.replace(/rgba\(0,240,255,0\.08\)/g, 'rgba(0,113,227,0.08)');
code = code.replace(/rgba\(255,255,255,0\.2\)/g, 'rgba(0,0,0,0.2)');
code = code.replace(/rgba\(0,0,0,0\.15\)/g, 'var(--bg-glass)');
code = code.replace(/rgba\(255,51,102,0\.1\)/g, 'var(--danger-color)');

// Save back
fs.writeFileSync('src/pages/Admin.tsx', code);
console.log('Done');
