var e=`import { ConceptCompare, DiffMark } from "@/entities/pattern/catalog/ConceptCompare";

export function PreCheckedOptInDemo() {
  return (
    <ConceptCompare
      tone="dark-pattern"
      left={{
        label: "다크 패턴",
        note: "마케팅 동의가 미리 켜져 있어요",
        content: (
          <>
            <p className="text-sm font-bold">회원가입</p>
            <label className="mt-2.5 flex items-center gap-2 text-sm">
              <input type="checkbox" defaultChecked /> [필수] 이용약관 동의
            </label>
            <DiffMark label="선택 표시 없이 미리 체크" className="mt-1.5">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked /> 마케팅 문자 받기
              </label>
            </DiffMark>
          </>
        ),
      }}
      right={{
        label: "바른 방법",
        note: "선택 동의는 직접 켜게 해요",
        content: (
          <>
            <p className="text-sm font-bold">회원가입</p>
            <label className="mt-2.5 flex items-center gap-2 text-sm">
              <input type="checkbox" /> [필수] 이용약관 동의
            </label>
            <DiffMark label="[선택] 표기·체크 해제" className="mt-1.5">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" /> [선택] 마케팅 문자 받기
              </label>
            </DiffMark>
          </>
        ),
      }}
    />
  );
}
`;export{e as default};