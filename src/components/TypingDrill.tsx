"use client";
// ⌨️ 단어/문장 따라 치기 칸
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/speech";
import { normalizeSentence, normalizeWord } from "@/lib/study";

type Props = {
  kind: "word" | "sentence";
  target: string; // 따라 칠 영어
  hint: string; // 위에 보여줄 한글 뜻
  count: number; // 지금까지 친 횟수
  total: number; // 목표 횟수
  onSuccess: () => void; // 한 번 맞게 칠 때마다 불려요
};

const HANGUL = /[ㄱ-ㅎㅏ-ㅣ가-힣]/;

export default function TypingDrill({ kind, target, hint, count, total, onSuccess }: Props) {
  const [value, setValue] = useState("");
  const [cheer, setCheer] = useState(false);
  const [shake, setShake] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const rate = kind === "word" ? 0.8 : 0.9;

  // 새 단어/문장이 나오면 먼저 발음을 한 번 들려줘요
  useEffect(() => {
    inputRef.current?.focus();
    const t = setTimeout(() => speak(target, rate), 600);
    return () => clearTimeout(t);
  }, [target, rate]);

  const matches = (text: string) =>
    kind === "word"
      ? normalizeWord(text) === normalizeWord(target)
      : normalizeSentence(text) === normalizeSentence(target);

  function handleChange(raw: string) {
    const text = raw.replace(/^[^A-Za-z0-9ㄱ-ㅎㅏ-ㅣ가-힣]+/, ""); // 앞에 붙은 문장부호/공백은 빼요
    if (text && matches(text)) {
      setValue("");
      speak(target, rate); // 완성할 때마다 정확한 발음 🔊
      setCheer(true);
      setTimeout(() => setCheer(false), 450);
      onSuccess();
    } else {
      setValue(text);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && value) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  }

  // 글자마다 맞으면 파란색, 틀리면 빨간색으로 보여줘요
  const chars = target.split("").map((ch, i) => {
    let cls = "text-slate-300";
    if (i < value.length) {
      cls = value[i].toLowerCase() === ch.toLowerCase() ? "text-blue-600" : "rounded bg-red-100 text-red-500";
    } else if (i === value.length) {
      cls = "text-slate-400 underline decoration-sky-400 decoration-4 underline-offset-8";
    }
    return (
      <span key={i} className={cls}>
        {ch === " " ? " " : ch}
      </span>
    );
  });

  return (
    <div className="flex flex-col items-center text-center">
      <p className="break-keep text-base font-medium text-sky-700">{hint}</p>

      <div
        className={`mt-3 font-mono font-bold tracking-wide break-words ${
          kind === "word" ? "text-4xl sm:text-5xl" : "text-xl leading-relaxed sm:text-2xl"
        }`}
      >
        {chars}
      </div>

      <div className="mt-3">
        <button
          type="button"
          onClick={() => {
            speak(target, rate);
            inputRef.current?.focus();
          }}
          className="rounded-full bg-sky-100 px-4 py-2 text-sm font-medium text-sky-700 transition hover:bg-sky-200 active:scale-95"
        >
          🔊 발음 듣기
        </button>
      </div>

      <input
        ref={inputRef}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onPaste={(e) => e.preventDefault()}
        placeholder={kind === "word" ? "여기에 단어를 입력하세요" : "여기에 문장을 따라 쓰세요"}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="none"
        spellCheck={false}
        enterKeyHint="done"
        className={`mt-5 w-full rounded-2xl border-2 bg-white px-4 py-3 text-center font-mono text-xl text-slate-800 outline-none transition placeholder:font-sans placeholder:text-base placeholder:text-slate-300 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 ${
          cheer ? "border-green-400 ring-4 ring-green-100" : "border-sky-200"
        } ${shake ? "shake border-red-300" : ""}`}
      />

      {HANGUL.test(value) && (
        <p className="mt-2 text-sm font-medium text-orange-500">
          한글이 입력되고 있어요. 키보드의 [한/영] 키를 눌러 영어로 바꿔 주세요.
        </p>
      )}

      {/* 몇 번 쳤는지 동그라미로 보여줘요 */}
      <div className="mt-5 flex max-w-xs flex-wrap justify-center gap-1.5">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`h-3 w-3 rounded-full transition ${i < count ? "bg-blue-500" : "bg-sky-100"}`}
          />
        ))}
      </div>
      <p className="mt-2 text-sm text-slate-500">
        <span className="text-lg font-bold text-blue-600">{count}</span> / {total}번
      </p>
    </div>
  );
}
