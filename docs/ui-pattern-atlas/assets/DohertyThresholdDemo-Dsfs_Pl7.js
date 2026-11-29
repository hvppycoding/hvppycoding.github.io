var e=`import { useEffect, useRef, useState } from "react";

import {
  ConceptCompare,
  DiffMark,
  ExampleCompareTabs,
} from "@/entities/pattern/catalog/ConceptCompare";

function SlackExample() {
  const [fast, setFast] = useState(true);
  const [state, setState] = useState<"idle" | "waiting" | "sent">("idle");
  const timerRef = useRef<number | null>(null);

  function clearPendingTimer() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  useEffect(() => {
    return () => {
      clearPendingTimer();
    };
  }, []);

  function selectMode(nextFast: boolean) {
    clearPendingTimer();
    setFast(nextFast);
    setState("idle");
  }

  function send() {
    clearPendingTimer();
    if (fast) {
      setState("sent");
      return;
    }
    setState("waiting");
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setState("sent");
    }, 900);
  }

  return (
    <div className="grid w-full gap-2.5">
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
          <span className="font-semibold text-slate-800">슬랙</span>
          <span>공식 동작을 바탕으로 재구성한 예시</span>
        </div>
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
            <button
              type="button"
              aria-pressed={!fast}
              onClick={() => selectMode(false)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                !fast ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              응답 대기 (0.9초)
            </button>
            <button
              type="button"
              aria-pressed={fast}
              onClick={() => selectMode(true)}
              className={\`cursor-pointer rounded-md py-1 font-medium \${
                fast ? "bg-white font-semibold text-slate-900 shadow-xs" : "text-slate-600"
              }\`}
            >
              즉시 반영 (0.1초)
            </button>
          </div>
          <div className="min-h-10 rounded-lg bg-white px-2.5 py-2 text-xs">
            {state === "idle" ? (
              <span className="text-slate-400">전송 버튼을 눌러 반응 차이를 느껴 보세요</span>
            ) : state === "waiting" ? (
              <span className="text-amber-700">서버 응답 기다리는 중…</span>
            ) : (
              <span className="font-medium text-slate-900">
                민수: 내일 10시 회의 괜찮아요!{" "}
                <span className="text-[10px] text-emerald-700">전송됨</span>
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={send}
            className="w-full cursor-pointer rounded-lg bg-slate-900 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            메시지 보내기
          </button>
        </div>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {state === "waiting"
          ? "0.4초를 넘기면 잠시 멈칫하며 대화 흐름이 끊겨요"
          : state === "sent" && fast
            ? "0.4초 안에 즉시 화면에 나타나 몰입이 이어져요"
            : state === "sent"
              ? "서버 응답이 끝난 뒤에야 메시지가 나타났어요"
              : "같은 메시지 전송도 0.4초 안팎의 반응 속도에 따라 체감이 달라요"}
      </p>
    </div>
  );
}

export function DohertyThresholdDemo() {
  return (
    <ExampleCompareTabs
      name="doherty-threshold"
      serviceLabel="슬랙 예시"
      serviceDemo={<SlackExample />}
      compareDemo={
        <ConceptCompare
          tone="compare"
          left={{
            label: "0.4초 초과 대기",
            note: "응답 전까지 화면이 멈춰 있어 다시 눌러야 할지 망설여져요",
            content: (
              <DiffMark label="체감 지연 발생">
                <p className="text-sm font-bold">저장 요청 중…</p>
                <p className="mt-1 text-xs text-slate-500">응답 시간 1.2초 · 화면 정지</p>
              </DiffMark>
            ),
          }}
          right={{
            label: "0.4초 이내 즉시 반응",
            note: "즉시 반영하거나 진행 표시를 바로 띄워 몰입을 유지해요",
            content: (
              <DiffMark label="임계 시간 내 피드백">
                <p className="text-sm font-bold text-emerald-800">저장됨</p>
                <p className="mt-1 text-xs text-slate-600">반응 시간 0.1초 · 백그라운드 동기화</p>
              </DiffMark>
            ),
          }}
        />
      }
    />
  );
}
`;export{e as default};