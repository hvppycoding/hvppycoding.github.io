var e=`import { useState } from "react";

import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function SneakIntoBasketDemo() {
  const [insurance, setInsurance] = useState(false);

  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "고르지 않은 배송 보험이 자동으로 담겼어요",
        content: (
          <div className="grid gap-1.5">
            <p className="text-sm">린넨 셔츠 39,000원</p>
            <DiffMark label="동의 없이 자동 포함">
              <p className="text-sm">
                배송 보험 3,000원 <span className="text-xs text-slate-400">(자동 추가)</span>
              </p>
              <p className="mt-1.5 border-t border-rose-200 pt-1.5 text-sm font-bold tabular-nums">
                합계 42,000원
              </p>
            </DiffMark>
          </div>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "추가 상품은 직접 고를 때만 담아요",
        content: (
          <div className="grid gap-1.5">
            <p className="text-sm">린넨 셔츠 39,000원</p>
            <DiffMark label="체크할 때만 합계 반영">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={insurance}
                  onChange={(event) => setInsurance(event.currentTarget.checked)}
                />
                배송 보험 3,000원 추가
              </label>
              <p className="mt-1.5 border-t border-emerald-200 pt-1.5 text-sm font-bold tabular-nums">
                합계 {insurance ? "42,000원" : "39,000원"}
              </p>
            </DiffMark>
          </div>
        ),
      }}
    />
  );
}
`;export{e as default};