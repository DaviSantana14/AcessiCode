export type Role = "estudante" | "educador";
export type KnowledgeLevel = "Não definido" | "Iniciante" | "Básico" | "Intermediário" | "Avançado";

type Preferences = { contrast: boolean; detailed: boolean };
type Draft = { html: string; css: string };

export type Demo = {
  role: Role | null;
  studentName: string;
  educatorName: string;
  accountEmail: string;
  className: string;
  classCode: string;
  knowledgeLevel: KnowledgeLevel;
  knowledgeScores: Record<string, number>;
  preferences: Preferences;
  completed: string[];
  drafts: Record<string, Draft>;
  currentLesson: string | null;
  studySeconds: number;
  checks: number;
  issues: Record<string, number>;
};

export const initialDemo: Demo = {
  role: null,
  studentName: "Estudante",
  educatorName: "Educador",
  accountEmail: "",
  className: "",
  classCode: "",
  knowledgeLevel: "Não definido",
  knowledgeScores: {},
  preferences: { contrast: false, detailed: false },
  completed: [],
  drafts: {},
  currentLesson: null,
  studySeconds: 0,
  checks: 0,
  issues: {},
};

const key = "acessicode-demo-v1";

export function readDemo(): Demo {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? { ...initialDemo, ...JSON.parse(raw) } : initialDemo;
  } catch {
    return initialDemo;
  }
}

export function writeDemo(demo: Demo) {
  try {
    if (demo === initialDemo) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(demo));
  } catch {
    // The demonstration remains usable in memory when browser storage is disabled.
  }
}

export function studyTime(seconds: number) {
  if (!seconds) return "0 min";
  if (seconds < 60) return `${seconds} s`;
  return `${Math.floor(seconds / 60)} min`;
}
