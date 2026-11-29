var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function StripeExample() {
  const [chunked, setChunked] = useState(true);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">스트라이프</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div>
            <p className="text-[11px] font-medium text-slate-600">카드 번호</p>
            <p className="mt-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-sm font-semibold tracking-wide text-slate-900 tabular-nums">
              {chunked ? "4242 4242 4242 4242" : "4242424242424242"}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!chunked}
              onClick={() => setChunked(false)}
              className={\`cursor-pointer rounded-md border py-1 font-medium \${
                !chunked
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700"
              }\`}
            >
              16자리 붙이기
            </button>
            <button
              type="button"
              aria-pressed={chunked}
              onClick={() => setChunked(true)}
              className={\`cursor-pointer rounded-md border py-1 font-medium \${
                chunked
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-slate-200 bg-white text-slate-700"
              }\`}
            >
              4자리씩 묶기
            </button>
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {chunked
          ? "4자리씩 4묶음으로 나누면 자릿수와 오타를 한눈에 확인해요"
          : "16자리를 붙이면 어디까지 읽었는지 시선이 쉽게 흔들려요"}
      </p>
    </div>
  );
}

export function MillersLawDemo() {
  return (
    <ExampleCompareTabs
      name="millers-law"
      serviceLabel="스트라이프 예시"
      serviceDemo={<StripeExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "한꺼번에 나열",
            note: "긴 번호가 이어져 있으면 중간 자릿수를 놓치기 쉬워요",
            content: (
              <>
                <p className="text-xs text-slate-500">연락처 확인</p>
                <DiffMark label="구분 없는 11자리" className="mt-2">
                  <p className="font-mono text-sm font-bold tabular-nums">01048291034</p>
                </DiffMark>
              </>
            ),
          }}
          right={{
            label: "묶음으로 나누기",
            note: "3~4자리씩 끊어 보여 주면 단기 기억 부담이 확 줄어요",
            content: (
              <>
                <p className="text-xs text-slate-500">연락처 확인</p>
                <DiffMark label="3묶음 청킹" className="mt-2">
                  <p className="font-mono text-sm font-bold tabular-nums">010-4829-1034</p>
                </DiffMark>
              </>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};