var e=`import { useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function UberExample() {
  const [autoDetect, setAutoDetect] = useState(true);

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">우버</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
          {autoDetect ? (
            <div className="space-y-1.5">
              <p className="text-[11px] text-emerald-700">현재 위치 자동 감지 · 강남역 2번 출구</p>
              <div className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-900">
                어디로 갈까요? (목적지만 입력)
              </div>
            </div>
          ) : (
            <div className="space-y-1 text-[11px] text-slate-600">
              <p className="rounded border border-slate-300 bg-white px-2 py-1">
                출발 시·구·동 입력
              </p>
              <p className="rounded border border-slate-300 bg-white px-2 py-1">
                출발 상세 위치 입력
              </p>
              <p className="rounded border border-slate-300 bg-white px-2 py-1">목적지 주소 입력</p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!autoDetect}
              onClick={() => setAutoDetect(false)}
              className={\`cursor-pointer rounded-md border py-1 font-medium \${
                !autoDetect
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700"
              }\`}
            >
              직접 입력 (3칸)
            </button>
            <button
              type="button"
              aria-pressed={autoDetect}
              onClick={() => setAutoDetect(true)}
              className={\`cursor-pointer rounded-md border py-1 font-medium \${
                autoDetect
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700"
              }\`}
            >
              자동 감지 (1칸)
            </button>
          </div>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {autoDetect
          ? "출발지 파악의 복잡성을 시스템이 대신 처리해 목적지 한 칸만 입력해요"
          : "출발지와 상세 위치를 사용자가 전부 입력하면 호출까지 단계가 길어져요"}
      </p>
    </div>
  );
}

export function TeslersLawDemo() {
  return (
    <ExampleCompareTabs
      name="teslers-law"
      serviceLabel="우버 예시"
      serviceDemo={<UberExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "사용자가 직접 처리",
            note: "시·도, 우편번호, 도로명을 모두 따로 입력해야 해요",
            content: (
              <DiffMark label="복잡성을 사용자에게 전가">
                <p className="text-xs text-slate-700">우편번호 · 시/도 · 구/군 · 도로명 4칸 입력</p>
              </DiffMark>
            ),
          }}
          right={{
            label: "시스템이 복잡성 흡수",
            note: "도로명 하나만 찾으면 나머지는 시스템이 자동으로 채워요",
            content: (
              <DiffMark label="자동 완성으로 입력 축소">
                <p className="text-xs font-medium text-slate-800">
                  주소 검색 1칸 → 우편번호·행정구역 자동 채움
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