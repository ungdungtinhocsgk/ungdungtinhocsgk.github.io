import { t as jsxRuntime } from "../_astro/jsx-runtime.CNoT-NCB.js";

const { jsx, jsxs } = jsxRuntime();
const keyRows = ["1234567890", "qwertyuiop", "asdfghjkl;", "zxcvbnm,./", " "];

function keyLabel(key) {
  return key === " " ? "Dấu cách" : key.toUpperCase();
}

function TypingKeyboard({ currentKey }) {
  return jsx("div", {
    className: "classroom-keyboard",
    "aria-hidden": true,
    children: keyRows.map(row => jsx("div", {
      className: "classroom-keyboard-row",
      children: [...row].map(key => jsx("kbd", {
        "data-current": key === currentKey,
        className: key === " " ? "classroom-space" : key === "f" || key === "j" ? "classroom-home-key" : undefined,
        children: keyLabel(key),
      }, key)),
    }, row)),
  });
}

function metric(label, value) {
  return jsxs("div", {
    children: [jsx("dt", { children: label }), jsx("dd", { children: value })],
  });
}

export function TypingClassroom({
  lessons, lesson, progress, expectedFinger, status, elapsed, feedback, inputRef, formatTime,
  onKeyDown, onSelect, onStart, onPause, onResume, onReset, onDownload, result,
}) {
  const completed = status === "completed";
  const locked = status === "running" || status === "paused";
  const cursor = progress?.cursor ?? 0;
  const attempts = progress?.attempts ?? 0;
  const currentKey = lesson.target[cursor];
  const lessonIndex = lessons.indexOf(lesson);
  const next = lessons[lessonIndex + 1];
  const accuracy = attempts === 0 ? "–" : Math.round(100 * cursor / attempts) + "%";
  const speed = elapsed > 0 && (completed || elapsed >= 3000) ? String(Math.round(60000 * cursor / elapsed)) : "–";
  const action = status === "running" ? onPause : status === "paused" ? onResume : onStart;
  const actionLabel = status === "running" ? "Tạm dừng" : status === "paused" ? "Tiếp tục" : completed ? "Luyện lại" : "Bắt đầu";
  const hint = completed ? "Đã hoàn thành bài."
    : status === "paused" ? "Bài đã tạm dừng."
      : feedback || (status === "running" ? "Gõ phím đang sáng. Em có thể nháy vào dòng phím nếu mất dấu chọn." : "Đặt tay trên bàn phím, rồi bấm Bắt đầu.");

  return jsxs("section", {
    className: "typing-classroom",
    "aria-label": "Bài luyện gõ lớp 3",
    onKeyDown(event) {
      if (event.key === "Escape" && status === "running") onPause();
    },
    children: [
      jsxs("nav", {
        className: "classroom-lessons",
        "aria-label": "Bài luyện",
        children: [
          jsx("h2", { children: "Bài luyện" }),
          jsx("ol", {
            children: lessons.map(item => jsx("li", {
              children: jsx("button", {
                type: "button", disabled: locked, "aria-current": item === lesson ? "step" : undefined,
                onClick: () => onSelect(item.id),
                children: item.title,
              }),
            }, item.id)),
          }),
        ],
      }),
      jsxs("div", {
        className: "classroom-training",
        children: [
          jsxs("header", {
            className: "classroom-training-heading",
            children: [
              jsxs("div", {
                children: [
                  jsx("h2", { children: lesson.title }),
                  jsx("p", { children: lesson.description }),
                ],
              }),
              jsxs("div", {
                className: "classroom-controls",
                children: [
                  completed && next
                    ? jsx("button", { type: "button", className: "classroom-primary", onClick: () => onSelect(next.id), children: "Bài tiếp theo" })
                    : jsx("button", { type: "button", className: "classroom-primary", onClick: action, children: actionLabel }),
                  locked && jsx("button", { type: "button", onClick: onReset, children: "Dừng bài" }),
                  completed && next && jsx("button", { type: "button", onClick: onStart, children: "Luyện lại" }),
                  completed && result && jsx("button", { type: "button", onClick: onDownload, children: "Tải kết quả JSON" }),
                ],
              }),
            ],
          }),
          jsxs("div", {
            className: "classroom-exercise",
            children: [
              jsx("p", { className: "classroom-hint", role: "status", children: hint }),
              jsx("div", {
                className: "classroom-sequence",
                ref: inputRef, tabIndex: 0, onKeyDown,
                "aria-label": "Vùng nhận phím · " + lesson.target,
                children: [...lesson.target].map((key, index) => jsx("span", {
                  "data-position": index < cursor ? "done" : index === cursor ? "current" : "ahead",
                  "aria-hidden": true,
                  children: key === " " ? "␣" : key,
                }, index)),
              }),
              jsxs("div", {
                className: "classroom-finger",
                children: [jsx("span", { children: "Phím cần gõ" }), jsx("kbd", { children: currentKey ? keyLabel(currentKey) : "–" }),
                  currentKey && jsx("span", { children: expectedFinger })],
              }),
              jsx(TypingKeyboard, { currentKey }),
            ],
          }),
          jsxs("dl", {
            className: "classroom-metrics",
            "aria-label": "Kết quả và thời gian",
            children: [
              metric("Phím đúng", cursor + "/" + lesson.target.length),
              metric("Chính xác", accuracy),
              metric("Ký tự/phút", speed),
              metric("Thời gian", formatTime(elapsed)),
            ],
          }),
        ],
      }),
    ],
  });
}
