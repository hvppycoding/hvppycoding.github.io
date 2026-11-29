var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function HiddenCostsDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "마지막 결제 단계에서 처음 붙는 비용이에요",
        content: (
          <div className="grid gap-2">
            <div>
              <p className="text-xs text-slate-500">상품 페이지</p>
              <p className="text-lg font-bold tabular-nums">39,000원</p>
            </div>
            <DiffMark label="결제 직전 +6,900원 추가">
              <p className="text-xs text-slate-500">결제 단계</p>
              <p className="text-lg font-bold tabular-nums">45,900원</p>
              <p className="text-xs text-rose-600">수수료·배송비 추가</p>
            </DiffMark>
          </div>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "처음부터 모든 비용이 든 가격을 보여 줘요",
        content: (
          <div className="grid gap-2">
            <DiffMark label="처음부터 총액 안내">
              <p className="text-xs text-slate-500">상품 페이지</p>
              <p className="text-lg font-bold tabular-nums">45,900원</p>
              <p className="text-xs text-slate-600">배송비·수수료 포함</p>
            </DiffMark>
            <div>
              <p className="text-xs text-slate-500">결제 단계</p>
              <p className="text-lg font-bold tabular-nums">45,900원</p>
            </div>
          </div>
        ),
      }}
    />
  );
}
`;export{e as default};