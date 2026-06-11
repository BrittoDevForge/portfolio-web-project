import express, { Request, Response } from 'express';
import mongoose from 'mongoose';
import Project from '../models/Project';
import Profile from '../models/Profile';
import Stat from '../models/Stat';
import WorkingTech from '../models/WorkingTech';

const router = express.Router();

// ----------------------------------------------------
// HEALTH
// ----------------------------------------------------
router.get('/health', (req: Request, res: Response) => {
  const isConnected = mongoose.connection.readyState === 1;
  res.json({ dbConnected: isConnected });
});

// ----------------------------------------------------
// AUTHENTICATION
// ----------------------------------------------------
router.post('/login', async (req: Request, res: Response) => {
  const { username, password } = req.body;

  const adminUser = process.env.ADMIN_USER || 'britt';
  const adminPass = process.env.ADMIN_PASS || '0611';

  if (username === adminUser && password === adminPass) {
    res.json({ success: true });
  } else {
    res.status(400).json({ message: 'Invalid Credentials' });
  }
});

// ----------------------------------------------------
// PROFILE ROUTES
// ----------------------------------------------------
router.get('/profile', async (req: Request, res: Response) => {
  try {
    const profile = await Profile.findOne();
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.json(profile);
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

// Protected (no JWT anymore)
router.post('/profile', async (req: Request, res: Response) => {
  try {
    let profile = await Profile.findOne();
    if (profile) {
      // Update
      profile = await Profile.findOneAndUpdate({}, { $set: req.body }, { new: true });
      return res.json(profile);
    }
    // Create
    profile = new Profile(req.body);
    await profile.save();
    res.json(profile);
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

// ----------------------------------------------------
// PROJECT ROUTES
// ----------------------------------------------------
router.get('/projects', async (req: Request, res: Response) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

// Protected (no JWT anymore)
router.post('/projects', async (req: Request, res: Response) => {
  try {
    const newProject = new Project(req.body);
    const project = await newProject.save();
    res.json(project);
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

// Protected (no JWT anymore)
router.put('/projects/:id', async (req: Request, res: Response) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.json(project);
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

// Protected (no JWT anymore)
router.delete('/projects/:id', async (req: Request, res: Response) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project removed' });
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});



// ----------------------------------------------------
// STATS (STATES) ROUTES
// ----------------------------------------------------
router.get('/states', async (req: Request, res: Response) => {
  try {
    const stats = await Stat.find().sort({ order: 1, createdAt: 1 });
    res.json(stats);
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

router.post('/states', async (req: Request, res: Response) => {
  try {
    const newStat = new Stat(req.body);
    const stat = await newStat.save();
    res.json(stat);
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

router.put('/states/:id', async (req: Request, res: Response) => {
  try {
    const stat = await Stat.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.json(stat);
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

router.delete('/states/:id', async (req: Request, res: Response) => {
  try {
    await Stat.findByIdAndDelete(req.params.id);
    res.json({ message: 'Stat removed' });
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

// Seed default stats
router.post('/states/seed', async (req: Request, res: Response) => {
  try {
    await Stat.deleteMany({});
    const defaultStats = [
      { target: 500, suffix: '+', label: 'Commits', sub: 'Code contributions this year', color: '#6366f1', iconName: 'git', ring: true, order: 0 },
      { target: 50, suffix: 'k+', label: 'Lines of Code', sub: 'Mostly deleted the next day', color: '#a78bfa', iconName: 'code', ring: true, order: 1 },
      { target: 12, suffix: '', label: 'Repositories', sub: 'Open & private projects', color: '#38bdf8', iconName: 'github', ring: false, order: 2 },
      { target: 180, suffix: 'd', label: 'Uptime', sub: 'Continuous learning streak', color: '#34d399', iconName: 'activity', ring: false, order: 3 },
    ];
    await Stat.insertMany(defaultStats);
    res.json({ message: 'Defaults seeded' });
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

// Reorder stats
router.put('/states/reorder', async (req: Request, res: Response) => {
  try {
    const { updates, id1, order1, id2, order2 } = req.body;
    if (updates && Array.isArray(updates)) {
      for (const u of updates) {
        await Stat.findByIdAndUpdate(u.id, { $set: { order: u.order } });
      }
    } else {
      await Stat.findByIdAndUpdate(id1, { $set: { order: order1 } });
      await Stat.findByIdAndUpdate(id2, { $set: { order: order2 } });
    }
    res.json({ message: 'Order updated' });
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

// ----------------------------------------------------
// WORKING TECH ROUTES
// ----------------------------------------------------
router.get('/workingtech', async (req: Request, res: Response) => {
  try {
    const techs = await WorkingTech.find().sort({ order: 1 });
    res.json(techs);
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

router.post('/workingtech', async (req: Request, res: Response) => {
  try {
    const newTech = new WorkingTech(req.body);
    const tech = await newTech.save();
    res.json(tech);
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

router.put('/workingtech/reorder', async (req: Request, res: Response) => {
  try {
    const { updates, id1, order1, id2, order2 } = req.body;
    if (updates && Array.isArray(updates)) {
      for (const u of updates) {
        await WorkingTech.findByIdAndUpdate(u.id, { $set: { order: u.order } });
      }
    } else {
      await WorkingTech.findByIdAndUpdate(id1, { $set: { order: order1 } });
      await WorkingTech.findByIdAndUpdate(id2, { $set: { order: order2 } });
    }
    res.json({ message: 'Order updated' });
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

router.put('/workingtech/:id', async (req: Request, res: Response) => {
  try {
    const tech = await WorkingTech.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.json(tech);
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

router.delete('/workingtech/:id', async (req: Request, res: Response) => {
  try {
    await WorkingTech.findByIdAndDelete(req.params.id);
    res.json({ message: 'Tech removed' });
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

// Seed default working techs
router.post('/workingtech/seed', async (req: Request, res: Response) => {
  try {
    await WorkingTech.deleteMany({});
    const defaultTechs = [
      { name: 'Java', category: 'Backend', iconName: 'java', color: '#fcd34d' },
      { name: 'Spring Boot', category: 'Backend', iconName: 'springboot', color: '#86efac' },
      { name: 'JPA / Hibernate', category: 'Backend', iconName: 'hibernate', color: '#818cf8' },
      { name: 'Swagger / OpenAPI', category: 'Backend', iconName: 'swagger', color: '#85d996' },
      { name: 'Spring Security + JWT', category: 'Backend', iconName: 'security', color: '#f9a8d4' },
      
      { name: 'Kotlin', category: 'Android', iconName: 'kotlin', color: '#d8b4fe' },
      { name: 'Jetpack Compose', category: 'Android', iconName: 'android', color: '#4ade80' },
      { name: 'ViewModel & Coroutines', category: 'Android', iconName: 'android', color: '#34d399' },
      { name: 'Retrofit / REST', category: 'Android', iconName: 'code', color: '#60a5fa' },
      
      { name: 'PostgreSQL', category: 'Data & Tools', iconName: 'postgresql', color: '#38bdf8' },
      { name: 'MySQL', category: 'Data & Tools', iconName: 'mysql', color: '#f59e0b' },
      { name: 'Docker', category: 'Data & Tools', iconName: 'docker', color: '#60a5fa' },
      { name: 'Git & GitHub', category: 'Data & Tools', iconName: 'git', color: '#fb7185' },
    ].map((t, i) => ({ ...t, order: i }));
    await WorkingTech.insertMany(defaultTechs);
    res.json({ message: 'Defaults seeded' });
  } catch (err: any) {
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

export default router;
