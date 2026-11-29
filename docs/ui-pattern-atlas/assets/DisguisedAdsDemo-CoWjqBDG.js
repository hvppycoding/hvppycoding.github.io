var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function DisguisedAdsDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "광고가 진짜 다운로드 버튼처럼 보여요",
        content: (
          <>
            <p className="text-sm font-bold">회의록.pdf</p>
            <DiffMark label="광고가 진짜 버튼처럼 위장" className="mt-2">
              <button
                type="button"
                className="w-full rounded-lg bg-emerald-500 py-2.5 text-sm font-bold text-white"
              >
                다운로드
              </button>
              <a href="#file" className="mt-1.5 block text-center text-[11px] text-slate-400">
                파일 받기 (2.1MB)
              </a>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "광고에는 광고라고 표시하고 따로 둬요",
        content: (
          <>
            <p className="text-sm font-bold">회의록.pdf</p>
            <button
              type="button"
              className="mt-2 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
            >
              다운로드 (2.1MB)
            </button>
            <DiffMark label="광고 라벨·영역 분리" className="mt-2">
              <p className="rounded-lg border border-dashed border-slate-300 bg-white p-2 text-xs text-slate-600">
                <b>광고</b> 클라우드 저장 공간 100GB
              </p>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
`;export{e as default};