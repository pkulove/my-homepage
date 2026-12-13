// 📅 공부 순서와 기록을 관리하는 규칙들
import {
  DAYS_PER_WEEK,
  SENTENCE_REPEAT,
  WORD_REPEAT,
  lessons,
  type WordItem,
} from "@/data/words";

export type Progress = {
  day: number; // 지금 공부 중인 Day
  phase: "words" | "sentences";
  index: number; // 몇 번째 단어/문장인지 (0부터)
  count: number; // 지금 단어/문장을 몇 번 쳤는지
  showTranslation: boolean; // 문장 번역을 보여주는 중인지
};

export type QuizResult = {
  word: string;
  meaning: string;
  answer: string;
  correct: boolean;
};

export type TestRecord = {
  id: string;
  kind: "daily" | "weekly";
  target: number; // daily면 Day 번호, weekly면 Week 번호
  date: string;
  score: number;
  total: number;
  results: QuizResult[];
};

export type StudyState = {
  version: 1;
  completed: { day: number; date: string }[];
  progress: Progress | null;
  tests: TestRecord[];
};

export type Plan =
  | { type: "dailyTest"; day: number }
  | { type: "weeklyTest"; week: number }
  | { type: "lesson"; day: number }
  | { type: "doneToday"; day: number }
  | { type: "allDone" };

const STORAGE_KEY = "word-study-v1";

export const emptyState = (): StudyState => ({ version: 1, completed: [], progress: null, tests: [] });

// 오늘 날짜를 "2026-12-06" 같은 글자로 (내 컴퓨터 시간 기준)
export function todayString(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function loadState(): StudyState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return emptyState();
    const parsed = JSON.parse(saved) as StudyState;
    return parsed.version === 1 ? parsed : emptyState();
  } catch {
    return emptyState();
  }
}

export function saveState(state: StudyState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export const hasTest = (s: StudyState, kind: TestRecord["kind"], target: number) =>
  s.tests.some((t) => t.kind === kind && t.target === target);

// 오늘 무엇을 해야 하는지 정해요
// 1) 오늘 이미 공부를 끝냈으면 → 쉬기
// 2) 어제(지난번) 공부한 단어 시험을 안 봤으면 → 일일 시험
// 3) 일주일(7일치)을 끝냈는데 주간 시험을 안 봤으면 → 주간 시험
// 4) 그 다음 Day 공부 시작
export function getPlan(s: StudyState, today: string): Plan {
  const n = s.completed.length;
  if (n > 0) {
    const last = s.completed[n - 1];
    if (last.date === today) return { type: "doneToday", day: last.day };
    if (!hasTest(s, "daily", last.day)) return { type: "dailyTest", day: last.day };
    if (last.day % DAYS_PER_WEEK === 0) {
      const week = last.day / DAYS_PER_WEEK;
      if (!hasTest(s, "weekly", week)) return { type: "weeklyTest", week };
    }
  }
  if (n >= lessons.length) return { type: "allDone" };
  return { type: "lesson", day: n + 1 };
}

export function wordsForDay(day: number): WordItem[] {
  return lessons[day - 1].words;
}

export function wordsForWeek(week: number): WordItem[] {
  const start = (week - 1) * DAYS_PER_WEEK;
  return lessons.slice(start, start + DAYS_PER_WEEK).flatMap((l) => l.words);
}

export function addTest(s: StudyState, record: Omit<TestRecord, "id">): StudyState {
  const id = `${record.kind}-${record.target}-${Date.now()}`;
  return { ...s, tests: [...s.tests, { ...record, id }] };
}

export function completeLesson(s: StudyState, day: number, today: string): StudyState {
  if (s.completed.some((c) => c.day === day)) return { ...s, progress: null };
  return { ...s, completed: [...s.completed, { day, date: today }], progress: null };
}

export const freshProgress = (day: number): Progress => ({
  day,
  phase: "words",
  index: 0,
  count: 0,
  showTranslation: false,
});

export const currentProgress = (s: StudyState, day: number): Progress =>
  s.progress?.day === day ? s.progress : freshProgress(day);

// 한 번 맞게 쳤을 때(또는 번역을 보고 '다음'을 눌렀을 때) 다음 단계로 넘어가요
// 단어 20번 × 10개 → 문장 5번 → 번역 보기 → 다음 문장 … (마지막 번역 뒤에는 completeLesson)
export function advance(p: Progress): Progress {
  const total = lessons[p.day - 1].words.length;
  if (p.phase === "words") {
    const count = p.count + 1;
    if (count < WORD_REPEAT) return { ...p, count };
    if (p.index + 1 < total) return { ...p, index: p.index + 1, count: 0 };
    return { ...p, phase: "sentences", index: 0, count: 0, showTranslation: false };
  }
  if (p.showTranslation) return { ...p, index: p.index + 1, count: 0, showTranslation: false };
  const count = p.count + 1;
  return count < SENTENCE_REPEAT ? { ...p, count } : { ...p, count, showTranslation: true };
}

// 타자 비교: 대소문자는 구분하지 않아요
export const normalizeWord = (t: string) => t.trim().toLowerCase();

// 문장 비교: 대소문자, 문장부호(. , ! ? ')와 여러 칸 띄어쓰기는 무시해요
export const normalizeSentence = (t: string) =>
  t
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
