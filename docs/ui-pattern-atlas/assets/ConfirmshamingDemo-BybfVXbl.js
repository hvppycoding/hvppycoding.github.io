var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function ConfirmshamingDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "거절하는 사람을 놀리는 문구예요",
        content: (
          <>
            <p className="text-sm font-bold">첫 구매 10% 할인 쿠폰 받기</p>
            <button
              type="button"
              className="mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
            >
              쿠폰 받기
            </button>
            <DiffMark label="죄책감 유도 문구" className="mt-2">
              <button type="button" className="w-full py-1 text-xs text-slate-500 underline">
                아니요, 저는 제값 다 낼게요
              </button>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "두 선택지를 같은 말투로 써요",
        content: (
          <>
            <p className="text-sm font-bold">첫 구매 10% 할인 쿠폰 받기</p>
            <button
              type="button"
              className="mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
            >
              쿠폰 받기
            </button>
            <DiffMark label="중립 문구·같은 비중" className="mt-2">
              <button
                type="button"
                className="w-full rounded-lg border border-slate-300 bg-white py-1.5 text-sm"
              >
                괜찮아요
              </button>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
`;export{e as default};