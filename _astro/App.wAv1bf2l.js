import { typingKeyLessons } from "../desktop/typing-lessons.js?v=2";
import { TypingClassroom } from "../desktop/typing-classroom.js?v=3";
import { t as react } from "./react.C1eXT9gT.js";
import { n as param } from "./tools.BycMwjAN.js";
import { D as resolveProfile, i as formatTime, t as jsxRuntime } from "./jsx-runtime.CNoT-NCB.js";
import { t as useSessionClock } from "./useSessionClock.B73AN6hS.js";

const { useEffect, useRef, useState } = react();
const { jsx } = jsxRuntime();
const profile = resolveProfile("typing", new URLSearchParams("profile=typing-vn-keyboard&book=typing-rapidtyping-ctst3"));
const lessons = typingKeyLessons.map(([id, title, target, description]) => ({ id, title, target, description }));
const fingerKeys = [
  ["1qaz", "út trái"], ["2wsx", "áp út trái"], ["3edc", "giữa trái"], ["45rfvtgb", "trỏ trái"],
  ["67yhnujm", "trỏ phải"], ["8ik,", "giữa phải"], ["9ol.", "áp út phải"], ["0p;/", "út phải"],
];

function finger(key) {
  if (key === " ") return "ngón cái";
  return "ngón " + fingerKeys.find(([keys]) => keys.includes(key))?.[1];
}

function codeFor(key) {
  const special = { " ": "Space", ";": "Semicolon", ",": "Comma", ".": "Period", "/": "Slash" };
  return special[key] ?? (/^[0-9]$/.test(key) ? "Digit" + key : "Key" + key.toUpperCase());
}

export default function TypingApp({ onResult }) {
  const [lesson, setLesson] = useState(() => {
    const id = param(new URLSearchParams(location.search), "lesson");
    return lessons.find(item => item.id === id) ?? lessons[0];
  });
  const session = useSessionClock();
  const inputRef = useRef(null);
  const run = useRef();
  const [progress, setProgress] = useState();
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (session.status === "running") inputRef.current?.focus();
  }, [session.status]);

  function update(next, message = "") {
    run.current = next;
    setProgress(next);
    setFeedback(message);
  }

  function reset() {
    session.reset();
    update(undefined);
  }

  function start() {
    const attempt = session.start();
    if (attempt) update({ runId: attempt.id, cursor: 0, attempts: 0, wrongAttempts: 0, errorsByExpectedCode: {} });
  }

  function handleKey(event) {
    const attempt = session.current.current;
    const current = run.current;
    if (!attempt || attempt.clock.status() !== "running" || current?.runId !== attempt.id) return;
    if (event.target !== event.currentTarget || event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.nativeEvent.isComposing || ["Process", "Dead", "Unidentified"].includes(event.key)) {
      return setFeedback("Hãy tắt bộ gõ tiếng Việt khi luyện vị trí phím.");
    }
    if (/^Numpad\d$/.test(event.code)) return setFeedback("Hãy dùng hàng phím số phía trên.");
    if (event.code === "Backspace") return setFeedback("Em không cần xóa phím gõ sai.");
    if (!/^(Key[A-Z]|Digit\d|Space|Quote|Semicolon|Comma|Period|Slash|Backslash|BracketLeft|BracketRight|Minus|Equal|Backquote)$/.test(event.code)) return;
    event.preventDefault();
    const expected = codeFor(lesson.target[current.cursor]);
    const correct = event.code === expected;
    const errors = current.errorsByExpectedCode;
    const next = {
      ...current,
      cursor: current.cursor + Number(correct),
      attempts: current.attempts + 1,
      wrongAttempts: current.wrongAttempts + Number(!correct),
      errorsByExpectedCode: correct ? errors : { ...errors, [expected]: (errors[expected] ?? 0) + 1 },
    };
    update(next, correct ? "" : "Chưa đúng vị trí phím. Em thử lại.");
    if (next.cursor !== lesson.target.length) return;
    session.update(attempt.id, "complete");
    const elapsed = attempt.clock.nowActiveMs();
    onResult({
      toolId: "typing", schemaVersion: 1, contentVersion: 1,
      attemptId: attempt.id, startedAt: attempt.startedAt, endedAt: new Date().toISOString(),
      elapsedActiveMs: elapsed, inputMode: "keyboard", outcome: "completed", lessonId: lesson.id,
      bookProfileId: profile?.bookProfileId, uiProfileId: profile?.uiProfileId, referenceId: profile?.referenceId,
      stats: {
        mode: "keys", correctKeys: next.cursor, attempts: next.attempts,
        errorsByExpectedCode: next.errorsByExpectedCode, accuracyPct: 100 * next.cursor / next.attempts,
        charsPerMinute: elapsed > 0 ? next.cursor * 60000 / elapsed : null,
      },
    });
  }

  const key = lesson.target[progress?.cursor ?? 0];
  return jsx(TypingClassroom, {
    lessons, lesson, progress, expectedFinger: key && finger(key),
    status: session.status, elapsed: session.elapsed, feedback, formatTime, inputRef,
    onKeyDown: handleKey,
    onSelect(id) {
      reset();
      setLesson(lessons.find(item => item.id === id));
    },
    onStart: start,
    onPause: () => session.update(session.attempt.id, "pause"),
    onResume: () => session.update(session.attempt.id, "resume"),
    onReset: reset,
  });
}
