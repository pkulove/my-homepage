"use client";
// 📊 시험 기록과 공부한 단어 다시 보기
import { DAYS_PER_WEEK, lessons } from "@/data/words";
import type { StudyState, TestRecord } from "@/lib/study";
import { LessonReview, SpeakButton, scoreOf } from "./Common";

type Props = {
  state: StudyState;
  onRetake: (kind: TestRecord["kind"], target: number) => void;
};

export default function Records({ state, onRetake }: Props) {
  const weekly = state.tests.filter((t) => t.kind === "weekly").reverse();
  const daily = state.tests.filter((t) => t.kind === "daily").reverse();
  const average = state.tests.length
    ? Math.round(state.tests.reduce((sum, t) => sum + scoreOf(t.score, t.total), 0) / state.tests.length)
    : null;

  return (
    <div className="space-y-8">
      {/* 한눈에 보기 */}
      <div className="grid grid-cols-3 gap-2 text-center sm:gap-3">
        <Stat label="공부한 날" value={`${state.completed.length}일`} />
        <Stat label="배운 단어" value={`${state.completed.length * 10}개`} />
        <Stat label="시험 평균" value={average === null ? "-" : `${average}점`} />
      </div>

      <section>
        <h3 className="mb-3 text-lg font-bold text-slate-800">🏆 주간 시험 기록</h3>
        {weekly.length === 0 ? (
          <Empty text="7일 공부를 마치면 다음 날 주간 시험이 열려요." />
        ) : (
          <div className="space-y-2">
            {weekly.map((t) => (
              <TestRow key={t.id} test={t} onRetake={onRetake} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h3 className="mb-3 text-lg font-bold text-slate-800">📝 일일 시험 기록</h3>
        {daily.length === 0 ? (
          <Empty text="공부한 다음 날, 시작하기 전에 어제 단어 시험을 봐요." />
        ) : (
          <div className="space-y-2">
            {daily.map((t) => (
              <TestRow key={t.id} test={t} onRetake={onRetake} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h3 className="mb-3 text-lg font-bold text-slate-800">📚 공부한 단어 다시 보기</h3>
        {state.completed.length === 0 ? (
          <Empty text="Day 1 공부를 마치면 여기에서 다시 볼 수 있어요." />
        ) : (
          <div className="space-y-2">
            {[...state.completed].reverse().map((c) => {
              const lesson = lessons[c.day - 1];
              return (
                <details key={c.day} className="group rounded-2xl border border-sky-100 bg-sky-50/60">
                  <summary className="flex cursor-pointer list-none items-center gap-2 p-4">
                    <span className="font-bold text-blue-600">Day {c.day}</span>
                    <span className="text-slate-700">{lesson.theme}</span>
                    <span className="ml-auto text-xs text-slate-400">{c.date}</span>
                    <span className="text-slate-400 transition group-open:rotate-180">▾</span>
                  </summary>
                  <div className="px-3 pb-3">
                    <LessonReview words={lesson.words} />
                  </div>
                </details>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function TestRow({ test, onRetake }: { test: TestRecord; onRetake: Props["onRetake"] }) {
  const points = scoreOf(test.score, test.total);
  const label =
    test.kind === "weekly"
      ? `Week ${test.target} (Day ${(test.target - 1) * DAYS_PER_WEEK + 1}~${test.target * DAYS_PER_WEEK})`
      : `Day ${test.target} 단어`;
  const color = points >= 80 ? "bg-blue-500" : points >= 50 ? "bg-sky-400" : "bg-orange-400";

  return (
    <details className="group rounded-2xl border border-sky-100 bg-white">
      <summary className="flex cursor-pointer list-none items-center gap-3 p-4">
        <div className="min-w-0">
          <p className="font-semibold text-slate-800">{label}</p>
          <p className="text-xs text-slate-400">
            {test.date} · {test.total}문제 중 {test.score}개
          </p>
        </div>
        <span className={`ml-auto rounded-full px-3 py-1 text-sm font-bold text-white ${color}`}>{points}점</span>
        <span className="text-slate-400 transition group-open:rotate-180">▾</span>
      </summary>
      <div className="border-t border-sky-50 p-4">
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {test.results.map((r) => (
            <li
              key={r.word}
              className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm ${r.correct ? "bg-sky-50" : "bg-red-50"}`}
            >
              <span>{r.correct ? "⭕" : "❌"}</span>
              <span className="font-mono font-bold text-slate-800">{r.word}</span>
              <span className="min-w-0 truncate text-slate-500">{r.meaning}</span>
              <span className="ml-auto">
                <SpeakButton text={r.word} rate={0.8} />
              </span>
            </li>
          ))}
        </ul>
        <button
          onClick={() => onRetake(test.kind, test.target)}
          className="mt-4 w-full rounded-xl border border-blue-200 bg-blue-50 py-2.5 font-semibold text-blue-600 transition hover:bg-blue-100"
        >
          🔁 이 시험 다시 보기
        </button>
      </div>
    </details>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-sky-50 to-blue-50 p-3 sm:p-4">
      <p className="text-xs text-slate-500 sm:text-sm">{label}</p>
      <p className="mt-1 text-lg font-bold text-blue-600 sm:text-2xl">{value}</p>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="rounded-2xl bg-slate-50 p-4 text-center text-sm text-slate-400">{text}</p>;
}
