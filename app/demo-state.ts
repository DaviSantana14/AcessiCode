export type Role = "estudante" | "educador";
export type KnowledgeLevel = "Não definido" | "Iniciante" | "Básico" | "Intermediário" | "Avançado";

type Preferences = { contrast: boolean; detailed: boolean };
type Draft = { html: string; css: string };
export type TeacherFeedback = { lessonId: string; message: string };
export type FailedAttempt = { code: string; ruleIds: string[] };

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
  failedChecks: number;
  lastCheckPassed: Record<string, boolean>;
  lastFailedAttempts: Record<string, FailedAttempt>;
  issues: Record<string, number>;
  feedback: Record<string, TeacherFeedback[]>;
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
  failedChecks: 0,
  lastCheckPassed: {},
  lastFailedAttempts: {},
  issues: {},
  feedback: {},
};

const key = "acessicode-demo-v1";

export function readDemo(): Demo {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return initialDemo;
    const saved: Partial<Demo> = JSON.parse(raw);
    // Older lessons had one rule each, so each recorded issue was one failed check.
    const failedChecks = saved.failedChecks ?? Object.values(saved.issues ?? {}).reduce((sum, count) => sum + count, 0);
    return { ...initialDemo, ...saved, failedChecks };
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
