var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function FakeScarcityDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "재고와 상관없이 늘 1개 남았다고 보여요",
        content: (
          <>
            <p className="text-sm font-bold">린넨 셔츠</p>
            <DiffMark label="허위 품절·경쟁 압박" className="mt-2">
              <p className="text-sm font-bold text-rose-600">남은 수량 1개!</p>
              <p className="text-xs text-rose-500">지금 37명이 보고 있어요</p>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "실제 재고만 압박 없이 알려요",
        content: (
          <>
            <p className="text-sm font-bold">린넨 셔츠</p>
            <DiffMark label="실제 수량만 담담히 표기" className="mt-2">
              <p className="text-sm text-slate-700">재고 12개</p>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
`;export{e as default};