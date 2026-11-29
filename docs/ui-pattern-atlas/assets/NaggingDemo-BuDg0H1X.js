var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function NaggingDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "닫아도 다음 화면에서 또 물어요",
        content: (
          <>
            <p className="text-sm font-bold">알림을 켜 주세요</p>
            <DiffMark label="반복 요청·거절 선택지 없음" className="mt-1.5">
              <p className="text-xs font-medium text-rose-600">오늘 3번째 요청</p>
              <button
                type="button"
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white py-1.5 text-sm"
              >
                나중에
              </button>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "다시 묻지 않기를 존중해요",
        content: (
          <>
            <p className="text-sm font-bold">알림을 켜 주세요</p>
            <DiffMark label="영구 거절 선택지 제공" className="mt-1.5">
              <p className="text-xs text-slate-500">한 번만 물어요</p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  className="rounded-lg border border-slate-200 bg-white py-1.5 text-xs font-medium"
                >
                  나중에
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-slate-300 bg-white py-1.5 text-xs font-medium"
                >
                  다시 묻지 않기
                </button>
              </div>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
`;export{e as default};