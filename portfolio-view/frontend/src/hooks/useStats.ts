import { useState, useEffect } from 'react';
import { API_URL } from '../config';

export interface StatData {
  _id?: string;
  target: number;
  suffix: string;
  label: string;
  sub: string;
  color: string;
  iconName: string;
  ring: boolean;
  order: number;
}

const DEFAULT_STATS: StatData[] = [
  { target: 500, suffix: '+', label: 'Commits', sub: 'Code contributions this year', color: '#6366f1', iconName: 'git', ring: true, order: 0 },
  { target: 50, suffix: 'k+', label: 'Lines of Code', sub: 'Mostly deleted the next day', color: '#a78bfa', iconName: 'code', ring: true, order: 1 },
  { target: 12, suffix: '', label: 'Repositories', sub: 'Open & private projects', color: '#38bdf8', iconName: 'github', ring: false, order: 2 },
  { target: 180, suffix: 'd', label: 'Uptime', sub: 'Continuous learning streak', color: '#34d399', iconName: 'activity', ring: false, order: 3 },
];

let cachedStats: StatData[] | null = null;
let statsPromise: Promise<StatData[]> | null = null;

export const useStats = () => {
  const [stats, setStats] = useState<StatData[]>(cachedStats || DEFAULT_STATS);
  const [loading, setLoading] = useState(!cachedStats);

  useEffect(() => {
    let isMounted = true;

    if (cachedStats) {
      return;
    }

    if (!statsPromise) {
      statsPromise = fetch(`${API_URL}/states`)
        .then(res => {
          if (!res.ok) throw new Error('Network response was not ok');
          return res.json();
        })
        .then((data: StatData[]) => {
          if (data && data.length > 0) {
            cachedStats = data;
            return data;
          }
          cachedStats = DEFAULT_STATS;
          return DEFAULT_STATS;
        })
        .catch(err => {
          console.error('Failed to fetch stats, using default', err);
          cachedStats = DEFAULT_STATS;
          return DEFAULT_STATS;
        });
    }

    statsPromise.then(data => {
      if (isMounted) {
        setStats(data);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return { stats, loading };
};
