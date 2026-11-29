var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

const FEED_ITEMS = [
  { tag: "요리 팁", title: "1분 계란말이 뒤집기" },
  { tag: "디자인", title: "버튼 여백 4px 규칙" },
  { tag: "여행", title: "교토 아침 산책 코스" },
] as const;

function TikTokExample() {
  const [index, setIndex] = useState(0);
  const current = FEED_ITEMS[index] ?? FEED_ITEMS[0];

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">틱톡</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl bg-slate-950 p-3 text-white">
          <div>
            <span className="inline-block rounded-full bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-300">
              추천 · {current.tag}
            </span>
            <p className="mt-2 text-sm font-bold">{current.title}</p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              {index + 1} / {FEED_ITEMS.length} · 다음 주제는 넘겨 봐야 알아요
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % FEED_ITEMS.length)}
            className="w-full cursor-pointer rounded-lg bg-white py-1.5 text-xs font-bold text-slate-950 hover:bg-slate-200"
          >
            다음 추천 보기
          </button>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {current.tag} · ‘{current.title}’ — 예상 못 한 새 주제가 기대감을 만들어요
      </p>
    </div>
  );
}

export function VariableRewardDemo() {
  return (
    <ExampleCompareTabs
      name="variable-reward"
      serviceLabel="틱톡 예시"
      serviceDemo={<TikTokExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "매번 같은 고정 보상",
            note: "결과가 완전히 예측되면 몇 번 만에 흥미가 식어요",
            content: (
              <DiffMark label="동일한 반복 결과">
                <p className="text-sm font-bold">출석 +10P</p>
                <p className="mt-1 text-xs text-slate-500">매일 같은 문구와 같은 결과</p>
              </DiffMark>
            ),
          }}
          right={{
            label: "예측 어려운 새 발견",
            note: "매번 다른 콘텐츠나 발견이 이어지면 다시 열어 보게 돼요. 멈춤 지점도 함께 두세요",
            content: (
              <DiffMark label="다양한 추천·새 발견">
                <p className="text-sm font-bold text-blue-800">오늘의 새로운 추천 도착</p>
                <p className="mt-1 text-xs text-slate-600">
                  요리 · 디자인 · 여행이 매번 다르게 등장
                </p>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};