import express, { Request, Response } from 'express';
import Project from '../models/Project';
import Profile from '../models/Profile';
import Stat from '../models/Stat';
import WorkingTech from '../models/WorkingTech';

const router = express.Router();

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
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// ----------------------------------------------------
// PROJECT ROUTES
// ----------------------------------------------------
router.get('/projects', async (req: Request, res: Response) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});



// ----------------------------------------------------
// STATS (STATES) ROUTES
// ----------------------------------------------------
router.get('/states', async (req: Request, res: Response) => {
  try {
    const stats = await Stat.find().sort({ order: 1, createdAt: 1 });
    res.json(stats);
  } catch (err) {
    res.status(500).send('Server Error');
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

export default router;
