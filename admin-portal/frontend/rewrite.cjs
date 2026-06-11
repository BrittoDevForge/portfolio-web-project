const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf-8');

// Replace Root Tokens
css = css.replace(/:root \{([\s\S]*?)\}/, `:root {
  --bg-base: #f5f5f7;
  --bg-glass: rgba(255, 255, 255, 0.85);
  --bg-glass-hover: rgba(255, 255, 255, 0.95);
  --bg-input: #ffffff;
  
  --border-glass: rgba(0, 0, 0, 0.08);
  --border-glass-light: rgba(0, 0, 0, 0.12);
  --border-focus: #0071e3;
  
  --text-primary: #1d1d1f;
  --text-secondary: #86868b;
  --text-muted: #a1a1a6;
  
  --accent-cyan: #0071e3;
  --accent-magenta: #ff3b30;
  --accent-purple: #5e5ce6;
  
  --success-color: #34c759;
  --warning-color: #ff9500;
  --danger-color: #ff3b30;

  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, sans-serif;
  --font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif;
  --font-mono: "SF Mono", "JetBrains Mono", monospace;
  
  --border-radius-sm: 12px;
  --border-radius: 20px;
  --border-radius-lg: 32px;
  
  --shadow-glass: 0 4px 24px rgba(0, 0, 0, 0.04);
  --shadow-glow: 0 0 0 transparent;
  
  --ease-fluid: cubic-bezier(0.25, 0.1, 0.25, 1);
}`);

// Remove dynamic body background
css = css.replace(/body::before \{[\s\S]*?\}/, '');

// Remove keyframes animations
css = css.replace(/@keyframes float-bg \{[\s\S]*?\}/, '');
css = css.replace(/@keyframes pulse-success \{[\s\S]*?\}/, '');
css = css.replace(/@keyframes pulse-danger \{[\s\S]*?\}/, '');
css = css.replace(/@keyframes gradient-shift \{[\s\S]*?\}/, '');

// Fix animations calls
css = css.replace(/animation: pulse-.*?;/g, '');
css = css.replace(/animation: float-bg.*?;/g, '');
css = css.replace(/animation: gradient-shift.*?;/g, '');

// Update other dark mode colors
css = css.replace(/color: #fff;/g, 'color: var(--text-primary);');
css = css.replace(/color: #ffffff;/g, 'color: var(--text-primary);');
css = css.replace(/background: rgba\(15, 15, 25, 0.4\);/g, 'background: var(--bg-glass);');
css = css.replace(/background: rgba\(25, 25, 40, 0.6\);/g, 'background: var(--bg-glass-hover);');
css = css.replace(/background: rgba\(0,0,0,0.4\);/g, 'background: var(--bg-glass);');
css = css.replace(/background: linear-gradient\(to bottom, rgba\(5,5,10,0.8\), transparent\);/g, 'background: linear-gradient(to bottom, rgba(245,245,247,0.9), transparent);');
css = css.replace(/background: linear-gradient\(135deg, rgba\(20, 10, 40, 0.8\) 0%, rgba\(5, 5, 10, 0.9\) 100%\);/g, 'background: var(--bg-glass);');
css = css.replace(/background: linear-gradient\(135deg, var\(--accent-cyan\), #0099ff\);/g, 'background: var(--accent-cyan);');

// Shadows
css = css.replace(/box-shadow: 0 30px 60px rgba\(0,0,0,0.6\)/g, 'box-shadow: var(--shadow-glass)');
css = css.replace(/text-shadow: 0 2px 10px rgba\(0,0,0,0.5\);/g, '');
css = css.replace(/box-shadow: 0 15px 35px rgba\(0, 0, 0, 0.5\)/g, 'box-shadow: var(--shadow-glass)');

// List Card Borders
css = css.replace(/\.list-item-card::before \{[\s\S]*?\}/, '');
css = css.replace(/\.list-item-card:hover::before \{[\s\S]*?\}/, '');
css = css.replace(/\.list-item-card\.active::before \{[\s\S]*?\}/, '');

fs.writeFileSync('src/index.css', css);
console.log('Done');
