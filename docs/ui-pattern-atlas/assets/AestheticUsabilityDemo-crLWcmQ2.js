var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function CanvaExample() {
  const [polished, setPolished] = useState(true);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">캔바</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
          {polished ? (
            <div className="rounded-lg bg-white p-2.5 shadow-xs">
              <p className="text-[10px] font-semibold tracking-wide text-violet-700">WORKSHOP</p>
              <p className="mt-0.5 text-sm font-bold text-slate-900">디자인 시스템 세미나</p>
              <p className="mt-1 text-[11px] text-slate-500">12월 5일 오후 2시 · 온라인</p>
            </div>
          ) : (
            <div className="border border-slate-400 bg-white p-1 text-slate-900">
              <span className="text-xs">WORKSHOP </span>
              <span className="text-xs">디자인 시스템 세미나 </span>
              <span className="text-xs">12월 5일 오후 2시 온라인</span>
            </div>
          )}
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!polished}
              onClick={() => setPolished(false)}
              className={\`cursor-pointer rounded-md border py-1 font-medium \${
                !polished
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700"
              }\`}
            >
              정돈 전
            </button>
            <button
              type="button"
              aria-pressed={polished}
              onClick={() => setPolished(true)}
              className={\`cursor-pointer rounded-md border py-1 font-medium \${
                polished
                  ? "border-violet-600 bg-violet-600 text-white"
                  : "border-slate-200 bg-white text-slate-700"
              }\`}
            >
              여백·위계 정돈
            </button>
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {polished
          ? "같은 글과 정보라도 여백과 크기 위계를 맞추면 훨씬 쓰기 쉬워 보여요"
          : "여백과 위계가 없으면 같은 내용도 복잡하고 다루기 어려워 보여요"}
      </p>
    </div>
  );
}

export function AestheticUsabilityDemo() {
  return (
    <ExampleCompareTabs
      name="aesthetic-usability-effect"
      serviceLabel="캔바 예시"
      serviceDemo={<CanvaExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "정렬·여백 없음",
            note: "기능은 같아도 시각적 정돈이 없으면 복잡하게 느껴져요",
            content: (
              <DiffMark label="균일하지 않은 밀집 배치">
                <p className="text-xs leading-tight text-slate-700">
                  이름/이메일/저장버튼이 간격 없이 한 줄에 붙어 있음
                </p>
              </DiffMark>
            ),
          }}
          right={{
            label: "여백·위계 정돈",
            note: "간격과 글자 위계를 맞추면 같은 기능도 신뢰감 있고 쉬워 보여요",
            content: (
              <DiffMark label="일관된 간격·크기 위계">
                <p className="text-sm font-bold text-slate-900">프로필 저장</p>
                <p className="mt-1 text-xs text-slate-500">항목별 간격과 버튼 강조를 정돈</p>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};