"use client";
// 여러 화면에서 같이 쓰는 작은 조각들
import { speak } from "@/lib/speech";
import type { WordItem } from "@/data/words";

export function SpeakButton({ text, rate, label }: { text: string; rate?: number; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => speak(text, rate)}
      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sky-100 px-3 py-1.5 text-sm font-medium text-sky-700 transition hover:bg-sky-200 active:scale-95"
      aria-label={`${text} 발음 듣기`}
    >
      🔊{label && <span>{label}</span>}
    </button>
  );
}

export function ProgressBar({ value, max }: { value: number; max: number }) {
  const percent = Math.round((value / max) * 100);
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-sky-100">
      <div
        className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-500 transition-all duration-500"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

// 공부한 단어와 문장을 다시 보는 목록
export function LessonReview({ words }: { words: WordItem[] }) {
  return (
    <ul className="space-y-3">
      {words.map((w) => (
        <li key={w.word} className="rounded-2xl border border-sky-100 bg-white p-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-slate-800">{w.word}</span>
            <SpeakButton text={w.word} rate={0.8} />
            <span className="ml-auto text-right text-sm text-slate-500">{w.meaning}</span>
          </div>
          <div className="mt-3 flex items-start gap-2 rounded-xl bg-sky-50 p-3">
            <div className="min-w-0 flex-1">
              <p className="font-medium text-slate-700">{w.sentence}</p>
              <p className="mt-1 break-keep text-sm text-slate-500">{w.translation}</p>
            </div>
            <SpeakButton text={w.sentence} rate={0.9} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export const scoreOf = (score: number, total: number) => Math.round((score / total) * 100);
