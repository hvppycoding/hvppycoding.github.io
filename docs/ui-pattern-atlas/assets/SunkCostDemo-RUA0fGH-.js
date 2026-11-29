var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

const DAYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] as const;

function GitHubExample() {
  const [committed, setCommitted] = useState(false);
  const streak = committed ? 14 : 13;

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">깃허브</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900">커밋 잔디 기록</span>
              <span className="font-bold text-emerald-700 tabular-nums">연속 {streak}일</span>
            </div>
            <div className="mt-2 grid grid-cols-7 gap-1" aria-hidden="true">
              {DAYS.map((day) => {
                const filled = day <= streak;
                return (
                  <span
                    key={day}
                    className={\`h-4 rounded \${
                      filled
                        ? day === 14
                          ? "bg-emerald-600"
                          : day % 3 === 0
                            ? "bg-emerald-500"
                            : "bg-emerald-300"
                        : "border border-dashed border-slate-300 bg-white"
                    }\`}
                  />
                );
              })}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCommitted((current) => !current)}
            className="w-full cursor-pointer rounded-lg bg-slate-900 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            {committed ? "오늘 기록 되돌리기" : "오늘 커밋 기록하기"}
          </button>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {committed
          ? "연속 14일 달성 · 쌓아 온 기록이 보이면 흐름을 끊지 않고 이어 가고 싶어져요"
          : "13일째 채운 칸이 보이면 마지막 빈 칸도 마저 채우고 싶어져요"}
      </p>
    </div>
  );
}

export function SunkCostDemo() {
  return (
    <ExampleCompareTabs
      name="sunk-cost-effect"
      serviceLabel="깃허브 예시"
      serviceDemo={<GitHubExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "누적 기록 미표시",
            note: "어제까지 얼마나 했는지 안 보이면 하루 걸러도 체감이 적어요",
            content: (
              <DiffMark label="축적된 노력 비가시화">
                <p className="text-sm font-bold">오늘의 학습</p>
                <p className="mt-1 text-xs text-slate-500">지난 기록 없이 단발성 시작</p>
              </DiffMark>
            ),
          }}
          right={{
            label: "연속 기록 시각화",
            note: "쌓아 온 노력이 보이면 습관을 이어 가지만, 쉬는 날 배려도 함께 두세요",
            content: (
              <DiffMark label="누적 투자 가시화">
                <p className="text-sm font-bold text-blue-800">연속 13일 기록 중</p>
                <p className="mt-1 text-xs text-slate-600">오늘 한 칸을 채우면 2주 연속 달성</p>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};