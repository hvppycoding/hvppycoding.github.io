var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function RoachMotelDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "가입은 버튼 하나인데 해지는 전화로만 돼요",
        content: (
          <>
            <p className="text-sm font-bold">구독 중 · 월 9,900원</p>
            <DiffMark label="전화 해지만 흐리게 안내" className="mt-2.5">
              <p className="text-[11px] text-slate-400">
                해지는 고객센터(평일 10~17시)로 전화해 주세요
              </p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "가입한 곳에서 같은 방법으로 해지해요",
        content: (
          <>
            <p className="text-sm font-bold">구독 중 · 월 9,900원</p>
            <DiffMark label="가입한 화면에서 바로 해지" className="mt-2.5">
              <button
                type="button"
                className="w-full rounded-lg border border-rose-300 bg-white py-1.5 text-sm font-medium text-rose-700"
              >
                구독 해지
              </button>
              <p className="mt-1.5 text-xs text-slate-600">
                다음 결제일 12월 1일까지 이용할 수 있어요
              </p>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
`;export{e as default};