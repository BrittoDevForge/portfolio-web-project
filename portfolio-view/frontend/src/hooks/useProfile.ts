import { useState, useEffect } from 'react';
import { API_URL } from '../config';

export interface ProfileData {
  name: string;
  role: string;
  bio: string;
  currentBuilding?: string;
  location?: string;
  openToWork?: boolean;
  email: string;
  linkedin: string;
  github: string;
  resume?: string;
}

const DEFAULT_PROFILE: ProfileData = {
  name: 'BRITTO RAJ',
  role: 'Backend Engineer·Android Developer',
  bio: "I build production-grade backends.\nI ship Android apps with Kotlin.\nI'm ready for my first dev role.",
  currentBuilding: 'Bookstore Inventory System',
  location: 'bangalore , karnataka ',
  openToWork: true,
  email: 'brittodev@proton.me',
  linkedin: 'https://www.linkedin.com/in/brittodev',
  github: 'https://github.com/BrittoDevForge',
  resume: 'https://drive.google.com/file/d/14hZq2xKC5d4G0mwtH41xKkdec_eldUft/view?usp=sharing'
};

let cachedProfile: ProfileData | null = null;
let profilePromise: Promise<ProfileData> | null = null;

export const useProfile = () => {
  const [profile, setProfile] = useState<ProfileData>(cachedProfile || DEFAULT_PROFILE);
  const [loading, setLoading] = useState(!cachedProfile);

  useEffect(() => {
    let isMounted = true;

    if (cachedProfile) {
      return;
    }

    if (!profilePromise) {
      profilePromise = fetch(`${API_URL}/profile`)
        .then(res => {
          if (!res.ok) throw new Error('Network response was not ok');
          return res.json();
        })
        .then((data: Partial<ProfileData>) => {
          // Helper to ensure URLs have protocol
          const normalizeUrl = (url: string) => {
            if (!url) return url;
            if (!/^https?:\/\//i.test(url)) return `https://${url}`;
            return url;
          };

          // Merge fetched data with default to ensure fallbacks
          const merged = { ...DEFAULT_PROFILE };
          for (const key in data) {
            const k = key as keyof ProfileData;
            // Only overwrite if the value exists, is not null, and is not an empty string
            if (data[k] !== undefined && data[k] !== null && data[k] !== '') {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              if (Array.isArray(data[k]) && (data[k] as any[]).length === 0) {
                // skip empty arrays to use defaults
              } else {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                let val = data[k] as any;
                if (k === 'linkedin' || k === 'github' || k === 'resume') {
                  val = normalizeUrl(val);
                }
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (merged as any)[k] = val;
              }
            }
          }
          cachedProfile = merged;
          return merged;
        })
        .catch(err => {
          console.error('Failed to fetch profile, using default', err);
          cachedProfile = DEFAULT_PROFILE;
          return DEFAULT_PROFILE;
        });
    }

    profilePromise.then(data => {
      if (isMounted) {
        setProfile(data);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return { profile, loading };
};
