import type { Metadata } from "next";
import RunningPuppies from "../RunningPuppies";
import StudyApp from "@/components/StudyApp";

export const metadata: Metadata = {
  title: "매일 영어 단어",
  description: "매일 10개씩, 따라 쓰고 듣고 시험 보며 익히는 영어 단어 공부",
};

// 예전 첫 화면이었던 영어 단어 공부 페이지 (/study)
export default function StudyPage() {
  return (
    <div className="relative flex flex-1 items-start justify-center px-3 pt-6 pb-44 sm:px-6 sm:pt-12 sm:pb-52">
      <RunningPuppies />
      <StudyApp />
    </div>
  );
}
