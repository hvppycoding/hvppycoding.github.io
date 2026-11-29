var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function ForcedContinuityDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "체험이 끝나면 알림 없이 바로 결제돼요",
        content: (
          <>
            <p className="text-sm font-bold">7일 무료 체험</p>
            <button
              type="button"
              className="mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
            >
              무료로 시작하기
            </button>
            <DiffMark label="버튼 아래 작고 흐린 고지" className="mt-2">
              <p className="text-[10px] text-slate-400">이후 월 14,900원 자동 결제</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "결제 날짜와 금액을 알리고 하루 전에 다시 알려요",
        content: (
          <>
            <p className="text-sm font-bold">7일 무료 체험</p>
            <DiffMark label="결제일·금액·사전 알림 명시" className="mt-1.5">
              <p className="text-xs font-medium text-slate-800">
                12월 1일부터 월 14,900원이 결제돼요
              </p>
              <p className="text-[11px] text-slate-500">
                결제 하루 전에 알려 드리고, 언제든 해지할 수 있어요
              </p>
            </DiffMark>
            <button
              type="button"
              className="mt-2 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
            >
              무료로 시작하기
            </button>
          </>
        ),
      }}
    />
  );
}
`;export{e as default};