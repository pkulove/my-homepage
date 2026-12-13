// 🔊 브라우저에 들어있는 미국식 영어 음성으로 발음을 들려줘요
const PREFERRED_VOICES = [
  "Google US English",
  "Microsoft Aria",
  "Microsoft Jenny",
  "Microsoft Guy",
  "Samantha",
  "Microsoft Zira",
];

function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  const us = voices.filter((v) => v.lang.replace("_", "-").toLowerCase() === "en-us");
  for (const name of PREFERRED_VOICES) {
    const found = us.find((v) => v.name.includes(name));
    if (found) return found;
  }
  return us[0] ?? voices.find((v) => v.lang.toLowerCase().startsWith("en")) ?? null;
}

export function speak(text: string, rate = 0.85) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel(); // 앞에서 나오던 소리는 멈추고
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = rate;
  const voice = pickVoice();
  if (voice) u.voice = voice;
  synth.speak(u);
}

// 페이지가 열릴 때 음성 목록을 미리 불러와요 (크롬은 처음에 비어 있어요)
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
}
