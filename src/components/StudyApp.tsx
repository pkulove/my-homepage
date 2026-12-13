"use client";
// 🐶 매일 영어 단어 공부: 전체 흐름을 이어주는 본체
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { DAYS_PER_WEEK, lessons, SENTENCE_REPEAT, WORD_REPEAT } from "@/data/words";
import {
  addTest,
  advance,
  completeLesson,
  currentProgress,
  getPlan,
  loadState,
  saveState,
  todayString,
  wordsForDay,
  wordsForWeek,
  type QuizResult,
  type StudyState,
  type TestRecord,
} from "@/lib/study";
import { LessonReview, ProgressBar, SpeakButton } from "./Common";
import Quiz, { TestResultView } from "./Quiz";
import Records from "./Records";
import TypingDrill from "./TypingDrill";

type Update = (fn: (s: StudyState) => StudyState) => void;

const noSubscribe = () => () => {};

// 저장된 기록은 브라우저에만 있으니, 브라우저에서 열렸을 때만 본체를 보여줘요
export default function StudyApp() {
  const inBrowser = useSyncExternalStore(noSubscribe, () => true, () => false);
  if (!inBrowser) {
    return (
      <Card>
        <p className="py-16 text-center text-slate-400">불러오는 중…</p>
      </Card>
    );
  }
  return <StudyMain />;
}

function StudyMain() {
  const [state, setState] = useState<StudyState>(loadState);
  const [today, setToday] = useState(todayString);
  const [view, setView] = useState<"study" | "records">("study");
  const [retake, setRetake] = useState<{ kind: TestRecord["kind"]; target: number } | null>(null);
  const [result, setResult] = useState<{ record: TestRecord; title: string } | null>(null);

  // 창으로 돌아올 때마다 날짜를 다시 확인해요 (자정이 지나면 다음 Day로)
  useEffect(() => {
    const refresh = () => setToday(todayString());
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, []);

  const update: Update = useCallback((fn) => {
    setState((prev) => {
      const next = fn(prev);
      saveState(next);
      return next;
    });
  }, []);

  const plan = getPlan(state, today);

  function finishTest(kind: TestRecord["kind"], target: number, title: string, results: QuizResult[]) {
    const record = {
      kind,
      target,
      date: today,
      score: results.filter((r) => r.correct).length,
      total: results.length,
      results,
    };
    update((s) => addTest(s, record));
    setResult({ record: { ...record, id: "latest" }, title });
    setRetake(null);
  }

  let content: React.ReactNode;

  if (view === "records") {
    content = (
      <Records
        state={state}
        onRetake={(kind, target) => {
          setRetake({ kind, target });
          setView("study");
        }}
      />
    );
  } else if (result) {
    content = <TestResultView record={result.record} title={result.title} onContinue={() => setResult(null)} />;
  } else if (retake) {
    const isWeekly = retake.kind === "weekly";
    const title = isWeekly ? `🔁 Week ${retake.target} 다시 시험` : `🔁 Day ${retake.target} 다시 시험`;
    content = (
      <>
        <Quiz
          key={`retake-${retake.kind}-${retake.target}`}
          title={title}
          description="복습 시험이에요. 결과는 기록에 새로 남아요."
          items={isWeekly ? wordsForWeek(retake.target) : wordsForDay(retake.target)}
          onComplete={(r) => finishTest(retake.kind, retake.target, title, r)}
        />
        <button onClick={() => setRetake(null)} className="mt-4 w-full text-sm text-slate-400 underline">
          그만두기
        </button>
      </>
    );
  } else if (plan.type === "dailyTest") {
    const title = `📝 Day ${plan.day} 단어 시험`;
    content = (
      <Quiz
        key={`daily-${plan.day}`}
        title={title}
        description={`지난번에 공부한 단어 10개예요. 시험을 보면 오늘 공부가 시작돼요!`}
        items={wordsForDay(plan.day)}
        onComplete={(r) => finishTest("daily", plan.day, title, r)}
      />
    );
  } else if (plan.type === "weeklyTest") {
    const from = (plan.week - 1) * DAYS_PER_WEEK + 1;
    const title = `🏆 Week ${plan.week} 주간 시험`;
    content = (
      <Quiz
        key={`weekly-${plan.week}`}
        title={title}
        description={`Day ${from}~${from + DAYS_PER_WEEK - 1}에서 공부한 단어 ${DAYS_PER_WEEK * 10}개를 모두 시험 봐요. 점수는 [기록] 탭에서 언제든 볼 수 있어요.`}
        items={wordsForWeek(plan.week)}
        onComplete={(r) => finishTest("weekly", plan.week, title, r)}
      />
    );
  } else if (plan.type === "lesson") {
    content = <LessonView day={plan.day} state={state} update={update} today={today} />;
  } else if (plan.type === "doneToday") {
    content = <DoneToday day={plan.day} />;
  } else {
    content = (
      <div className="py-10 text-center">
        <p className="text-5xl">🎓</p>
        <h2 className="mt-4 text-2xl font-bold text-slate-800">{lessons.length}일 과정을 모두 마쳤어요!</h2>
        <p className="mt-2 text-slate-500">[기록] 탭에서 배운 단어를 복습하고 시험을 다시 볼 수 있어요.</p>
      </div>
    );
  }

  return (
    <Card>
      {/* 머리 부분 */}
      <header className="mb-6">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🐶</span>
          <div className="min-w-0">
            <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">매일 영어 단어</h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              {today} · {state.completed.length} / {lessons.length}일 완료
            </p>
          </div>
        </div>
        <nav className="mt-4 grid grid-cols-2 gap-1 rounded-2xl bg-sky-50 p-1">
          {(
            [
              ["study", "📖 오늘 공부"],
              ["records", "📊 기록 · 복습"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setView(key)}
              className={`rounded-xl py-2 text-sm font-semibold transition ${
                view === key ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      {content}
    </Card>
  );
}

// 하루 공부: 단어 따라 쓰기 → 문장 따라 쓰기 → 번역 보기
function LessonView({ day, state, update, today }: { day: number; state: StudyState; update: Update; today: string }) {
  const lesson = lessons[day - 1];
  const words = lesson.words;
  const p = currentProgress(state, day);
  const w = words[p.index];
  const next = () => update((s) => ({ ...s, progress: advance(currentProgress(s, day)) }));

  const totalSteps = words.length * (WORD_REPEAT + SENTENCE_REPEAT);
  const doneSteps =
    p.phase === "words"
      ? p.index * WORD_REPEAT + p.count
      : words.length * WORD_REPEAT + p.index * SENTENCE_REPEAT + p.count;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-blue-500 px-3 py-1 text-sm font-bold text-white">Day {day}</span>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-700">{lesson.level}</span>
        <span className="text-sm text-slate-500">{lesson.theme}</span>
      </div>
      <div className="mt-3">
        <ProgressBar value={doneSteps} max={totalSteps} />
      </div>

      {/* 오늘의 단어 10개 */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {words.map((item, i) => {
          const done = p.phase === "sentences" || i < p.index;
          const active = p.phase === "words" && i === p.index;
          return (
            <span
              key={item.word}
              className={`rounded-lg px-2 py-1 font-mono text-xs ${
                active ? "bg-blue-500 text-white" : done ? "bg-sky-100 text-sky-700" : "bg-slate-50 text-slate-400"
              }`}
            >
              {done && "✓ "}
              {item.word}
            </span>
          );
        })}
      </div>

      <div className="mt-6 rounded-3xl bg-gradient-to-b from-sky-50 to-white p-5 sm:p-6">
        <p className="mb-4 text-center text-sm font-semibold text-slate-500">
          {p.phase === "words"
            ? `1단계 · 단어 따라 쓰기 (${p.index + 1}/${words.length})`
            : `2단계 · 문장 따라 쓰기 (${p.index + 1}/${words.length})`}
        </p>

        {p.phase === "words" ? (
          <TypingDrill
            key={`w-${day}-${p.index}`}
            kind="word"
            target={w.word}
            hint={w.meaning}
            count={p.count}
            total={WORD_REPEAT}
            onSuccess={next}
          />
        ) : p.showTranslation ? (
          <div className="text-center">
            <p className="text-sm text-sky-700">잘했어요! 문장의 뜻을 확인해 보세요 👏</p>
            <div className="mt-4 rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-xl font-semibold text-slate-800 sm:text-2xl">{w.sentence}</p>
              <div className="mt-2">
                <SpeakButton text={w.sentence} rate={0.9} label="다시 듣기" />
              </div>
              <p className="mt-4 text-xs font-semibold text-slate-400">한글 번역</p>
              <p className="mt-1 break-keep text-lg font-bold text-blue-600">{w.translation}</p>
            </div>
            <button
              autoFocus
              onClick={() => (p.index + 1 < words.length ? next() : update((s) => completeLesson(s, day, today)))}
              className="mt-5 w-full rounded-2xl bg-blue-500 py-3 font-bold text-white shadow-md shadow-blue-200 transition hover:bg-blue-600 active:scale-[0.98]"
            >
              {p.index + 1 < words.length ? "다음 문장 ▶" : "오늘 공부 마치기 🎉"}
            </button>
          </div>
        ) : (
          <TypingDrill
            key={`s-${day}-${p.index}`}
            kind="sentence"
            target={w.sentence}
            hint={`오늘의 단어: ${w.word} · ${w.meaning}`}
            count={p.count}
            total={SENTENCE_REPEAT}
            onSuccess={next}
          />
        )}
      </div>

      <p className="mt-4 break-keep text-center text-xs text-slate-400">
        대소문자는 구분하지 않아요. 문장에서는 마침표·쉼표 같은 문장부호도 빼고 써도 돼요.
      </p>
    </div>
  );
}

// 오늘 공부를 마친 뒤 보여주는 화면 (단어·문장·번역 정리)
function DoneToday({ day }: { day: number }) {
  const lesson = lessons[day - 1];
  const weekDone = day % DAYS_PER_WEEK === 0;
  return (
    <div>
      <div className="rounded-3xl bg-gradient-to-br from-sky-400 to-blue-600 p-6 text-center text-white shadow-lg">
        <p className="text-4xl">🎉</p>
        <h2 className="mt-2 text-2xl font-bold">Day {day} 공부 완료!</h2>
        <p className="mt-2 break-keep text-sm text-sky-50">
          내일은 오늘 배운 단어 시험부터 시작해요.
          {weekDone && ` 일주일 공부를 다 마쳤으니, 주간 시험(${DAYS_PER_WEEK * 10}단어)도 함께 봐요!`}
        </p>
      </div>
      <h3 className="mt-6 mb-3 font-bold text-slate-700">오늘 배운 단어와 문장</h3>
      <LessonReview words={lesson.words} />
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative z-10 w-full max-w-2xl rounded-3xl border border-white/70 bg-white/90 p-5 shadow-xl shadow-sky-200/60 backdrop-blur-md sm:p-8">
      {children}
    </main>
  );
}
