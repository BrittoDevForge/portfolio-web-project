import { useState, useEffect } from 'react';
import { API_URL } from '../config';

export interface WorkingTechData {
  _id?: string;
  name: string;
  category: 'Backend' | 'Android' | 'Data & Tools';
  iconName: string;
  color: string;
  order: number;
}

const DEFAULT_WORKING_TECHS: WorkingTechData[] = [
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
].map((t, i) => ({ ...t, order: i } as WorkingTechData));

let cachedTechs: WorkingTechData[] | null = null;
let techsPromise: Promise<WorkingTechData[]> | null = null;

export const useWorkingTech = () => {
  const [techs, setTechs] = useState<WorkingTechData[]>(cachedTechs || DEFAULT_WORKING_TECHS);
  const [loading, setLoading] = useState(!cachedTechs);

  useEffect(() => {
    let isMounted = true;

    if (cachedTechs) {
      return;
    }

    if (!techsPromise) {
      techsPromise = fetch(`${API_URL}/workingtech`)
        .then(res => {
          if (!res.ok) throw new Error('Network response was not ok');
          return res.json();
        })
        .then((data: WorkingTechData[]) => {
          if (data && data.length > 0) {
            cachedTechs = data;
            return data;
          }
          cachedTechs = DEFAULT_WORKING_TECHS;
          return DEFAULT_WORKING_TECHS;
        })
        .catch(err => {
          console.error('Failed to fetch working tech, using default', err);
          cachedTechs = DEFAULT_WORKING_TECHS;
          return DEFAULT_WORKING_TECHS;
        });
    }

    techsPromise.then(data => {
      if (isMounted) {
        setTechs(data);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return { techs, loading };
};
