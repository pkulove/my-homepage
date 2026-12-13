"use client";
// 📝 단어 시험: 한글 뜻을 보고 (발음을 듣고) 영어 단어를 써요
import { useEffect, useRef, useState } from "react";
import type { WordItem } from "@/data/words";
import { speak } from "@/lib/speech";
import { normalizeWord, shuffle, type QuizResult, type TestRecord } from "@/lib/study";
import { ProgressBar, SpeakButton, scoreOf } from "./Common";

type Props = {
  title: string;
  description: string;
  items: WordItem[];
  onComplete: (results: QuizResult[]) => void;
};

export default function Quiz({ title, description, items, onComplete }: Props) {
  const [order] = useState(() => shuffle(items)); // 문제 순서를 섞어요
  const [i, setI] = useState(0);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState<boolean | null>(null);
  const [results, setResults] = useState<QuizResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const item = order[i];
  const correctCount = results.filter((r) => r.correct).length;

  useEffect(() => {
    inputRef.current?.focus();
    const t = setTimeout(() => speak(item.word, 0.8), 400);
    return () => clearTimeout(t);
  }, [item]);

  function grade(given: string) {
    const correct = normalizeWord(given) === normalizeWord(item.word);
    setChecked(correct);
    setResults((r) => [...r, { word: item.word, meaning: item.meaning, answer: given.trim(), correct }]);
    if (!correct) speak(item.word, 0.8);
  }

  function next() {
    if (i + 1 < order.length) {
      setI(i + 1);
      setAnswer("");
      setChecked(null);
    } else {
      onComplete(results);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (checked === null) {
      if (answer.trim()) grade(answer);
    } else {
      next();
    }
  }

  return (
    <div>
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
        <p className="mt-1 break-keep text-sm text-slate-500">{description}</p>
      </div>

      <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
        <span>
          문제 <b className="text-blue-600">{i + 1}</b> / {order.length}
        </span>
        <span>맞힌 개수 {correctCount}</span>
      </div>
      <div className="mt-2">
        <ProgressBar value={i + (checked === null ? 0 : 1)} max={order.length} />
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col items-center text-center">
        <p className="text-sm text-sky-700">이 뜻의 영어 단어는?</p>
        <p className="mt-2 break-keep text-3xl font-bold text-slate-800">{item.meaning}</p>
        <div className="mt-3">
          <SpeakButton text={item.word} rate={0.8} label="다시 듣기" />
        </div>

        <input
          ref={inputRef}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          readOnly={checked !== null}
          placeholder="영어 단어를 입력하고 Enter"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          className={`mt-5 w-full rounded-2xl border-2 bg-white px-4 py-3 text-center font-mono text-xl outline-none transition placeholder:font-sans placeholder:text-base placeholder:text-slate-300 focus:ring-4 ${
            checked === null
              ? "border-sky-200 focus:border-sky-400 focus:ring-sky-100"
              : checked
                ? "border-green-400 ring-green-100"
                : "border-red-300 ring-red-100"
          }`}
        />

        {checked === null ? (
          <div className="mt-4 flex w-full gap-2">
            <button
              type="button"
              onClick={() => grade("")}
              className="flex-1 rounded-2xl border border-slate-200 bg-white py-3 font-medium text-slate-500 transition hover:bg-slate-50"
            >
              모르겠어요
            </button>
            <button
              type="submit"
              className="flex-[2] rounded-2xl bg-blue-500 py-3 font-bold text-white shadow-md shadow-blue-200 transition hover:bg-blue-600 active:scale-[0.98]"
            >
              확인
            </button>
          </div>
        ) : (
          <>
            <p className={`mt-4 text-lg font-bold ${checked ? "text-green-600" : "text-red-500"}`}>
              {checked ? "정답이에요! 🎉" : (
                <>
                  아쉬워요. 정답은 <span className="font-mono text-blue-600">{item.word}</span>
                </>
              )}
            </p>
            <button
              type="submit"
              className="mt-3 w-full rounded-2xl bg-blue-500 py-3 font-bold text-white shadow-md shadow-blue-200 transition hover:bg-blue-600 active:scale-[0.98]"
            >
              {i + 1 < order.length ? "다음 문제 ▶" : "결과 보기"}
            </button>
          </>
        )}
      </form>
    </div>
  );
}

// 시험 결과 화면
export function TestResultView({
  record,
  title,
  onContinue,
}: {
  record: TestRecord;
  title: string;
  onContinue: () => void;
}) {
  const points = scoreOf(record.score, record.total);
  const wrong = record.results.filter((r) => !r.correct);
  const message =
    points === 100 ? "완벽해요! 최고예요 🏆" : points >= 80 ? "아주 잘했어요! 👏" : points >= 50 ? "좋아요, 조금만 더 힘내요! 💪" : "괜찮아요, 복습하면 금방 늘어요 🐶";

  return (
    <div className="text-center">
      <h2 className="text-xl font-bold text-slate-800">{title} 결과</h2>
      <div className="mx-auto mt-5 flex h-36 w-36 flex-col items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-lg">
        <span className="text-5xl font-bold">{points}</span>
        <span className="text-sm">점</span>
      </div>
      <p className="mt-3 text-slate-600">
        {record.total}문제 중 <b className="text-blue-600">{record.score}</b>개 맞혔어요
      </p>
      <p className="mt-1 text-lg font-semibold text-slate-700">{message}</p>

      {wrong.length > 0 && (
        <div className="mt-6 text-left">
          <p className="mb-2 text-sm font-semibold text-slate-600">틀린 단어 다시 보기</p>
          <ul className="space-y-2">
            {wrong.map((r) => (
              <li key={r.word} className="flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2">
                <span className="font-mono text-lg font-bold text-slate-800">{r.word}</span>
                <SpeakButton text={r.word} rate={0.8} />
                <span className="ml-auto text-right text-sm text-slate-500">
                  {r.meaning}
                  {r.answer && <span className="block text-xs text-red-400">내 답: {r.answer}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={onContinue}
        className="mt-6 w-full rounded-2xl bg-blue-500 py-3 font-bold text-white shadow-md shadow-blue-200 transition hover:bg-blue-600"
      >
        계속하기 ▶
      </button>
    </div>
  );
}
