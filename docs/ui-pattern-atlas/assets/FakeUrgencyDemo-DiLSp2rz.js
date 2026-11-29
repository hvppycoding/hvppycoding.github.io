var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function FakeUrgencyDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "새로고침하면 시간이 다시 처음부터 시작돼요",
        content: (
          <DiffMark label="반복 초기화되는 카운트다운">
            <p className="rounded-lg bg-rose-600 px-3 py-2 text-center text-sm font-bold text-white tabular-nums">
              특가 종료까지 09:59
            </p>
            <p className="mt-1.5 text-center text-[11px] text-slate-500">
              새로고침하면 다시 10:00부터
            </p>
          </DiffMark>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "실제로 끝나는 날짜와 시간을 알려요",
        content: (
          <DiffMark label="고정된 실제 마감 일시">
            <p className="rounded-lg bg-slate-100 px-3 py-2 text-center text-sm font-semibold tabular-nums">
              특가는 11월 30일 23:59에 끝나요
            </p>
          </DiffMark>
        ),
      }}
    />
  );
}
`;export{e as default};