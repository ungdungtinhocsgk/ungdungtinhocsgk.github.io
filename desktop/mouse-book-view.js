import { t as jsxRuntime } from "../_astro/jsx-runtime.CNoT-NCB.js";

const { jsx, jsxs } = jsxRuntime();

function MouseBookHelp() {
  return jsxs("details", {
    className: "mouse-book-help",
    children: [
      jsx("summary", { children: "Hướng dẫn" }),
      jsxs("div", {
        className: "mouse-book-help-content",
        children: [
          jsx("p", { children: "Nháy vào vùng luyện hoặc nhấn một phím để bắt đầu. N chuyển mức, Q đóng bài." }),
          jsx("p", { children: "Mỗi lượt bắt đầu với 100 điểm. Mỗi ¼ giây trừ 1 điểm (tối đa 30), mỗi lần trượt trừ 10 điểm (tối đa 40). Điểm mức là trung bình các lượt đã hoàn thành." }),
          jsx("p", { children: "Xếp loại Tốt từ 85 điểm, Đạt từ 60 điểm. Dùng chuột hoặc trackpad để luyện đủ năm thao tác." }),
          jsx("a", { href: "/cong-cu/luyen-chuot/", children: "Mở bài luyện chạm" }),
        ],
      }),
    ],
  });
}

function MouseBookPrompt({
  status, lesson, result, elapsed, completedCount, totalLevels, isFinal, onNext, onSave,
}) {
  if (status === "running") return null;

  let heading;
  let message;
  let actions;
  if (status === "completed" && result) {
    heading = isFinal ? "Kết quả buổi luyện" : "Xong mức " + lesson.number;
    message = isFinal
      ? "Đã hoàn thành " + completedCount + "/" + totalLevels + " mức · " + elapsed + " ở mức cuối"
      : "10 lượt · " + elapsed + " · Nhấn phím để sang mức sau";
    actions = jsxs("div", {
      className: "mouse-book-result-actions",
      children: [
        !isFinal && jsx("button", { type: "button", onClick: onNext, children: "Mức tiếp theo" }),
        jsx("button", { type: "button", onClick: onSave, children: "Tải kết quả JSON" }),
      ],
    });
  } else if (status === "paused") {
    heading = "Đã tạm dừng";
    message = "Bấm Tiếp tục để luyện tiếp.";
  } else {
    heading = lesson.title;
    message = "Nhấn một phím hoặc nháy vào vùng luyện.";
  }

  return jsxs("div", {
    className: "mouse-book-prompt",
    children: [jsx("strong", { children: heading }), jsx("span", { children: message }), actions],
  });
}

export function MouseBookView({
  frameRef, expanded, status, fullscreen, lesson, score, hits, targetCount, feedback,
  result, elapsed, completedCount, totalLevels, onStart, onPause, onResume,
  onSkip, onNext, onReset, onFullscreen, onSave, onKeyDown, children,
}) {
  const isFinal = lesson.number === totalLevels;
  const isComplete = status === "completed";
  const startAction = status === "running" ? onPause : status === "paused" ? onResume : onStart;
  const startLabel = status === "running" ? "Tạm dừng"
    : status === "paused" ? "Tiếp tục" : isComplete ? "Chơi lại" : "Bắt đầu";

  return jsxs("section", {
    ref: frameRef,
    className: "mouse-lesson-frame" + (expanded ? " mouse-expanded" : ""),
    "aria-label": "Khu luyện tập",
    onKeyDown,
    children: [
      jsxs("header", {
        className: "mouse-book-header",
        children: [
          jsxs("div", {
            className: "mouse-book-controls",
            children: [
              jsx("button", { type: "button", onClick: startAction, children: startLabel }),
              jsx("button", { type: "button", onClick: onSkip, disabled: isFinal, children: "Mức sau (N)" }),
              jsx("button", { type: "button", onClick: onReset, children: "Về đầu" }),
              jsx("button", {
                type: "button", id: "mouse-fullscreen", onClick: onFullscreen,
                children: fullscreen || expanded ? "Thu nhỏ vùng luyện" : "Toàn màn hình",
              }),
              jsx(MouseBookHelp, {}),
            ],
          }),
          jsxs("p", {
            className: "mouse-book-instruction",
            children: ["Mức " + lesson.number + "/" + totalLevels + " · ", lesson.instruction],
          }),
        ],
      }),
      jsxs("div", {
        className: "mouse-board mouse-book-board",
        "data-lesson": lesson.id,
        children: [
          children,
          jsx(MouseBookPrompt, { status, lesson, result, elapsed, completedCount, totalLevels, isFinal, onNext, onSave }),
          jsx("p", { className: "mouse-book-feedback", role: "status", children: feedback }),
        ],
      }),
      jsxs("dl", {
        className: "mouse-book-hud",
        "aria-label": "Điểm và tiến độ",
        children: [
          jsxs("div", { children: [jsx("dt", { children: "Điểm" }), jsx("dd", { children: score?.score ?? "–" })] }),
          jsxs("div", { children: [jsx("dt", { children: "Xếp loại" }), jsx("dd", { children: score?.rating ?? "–" })] }),
          jsxs("div", { children: [jsx("dt", { children: "Lượt" }), jsx("dd", { children: Math.min(hits + 1, targetCount) + "/" + targetCount })] }),
        ],
      }),
    ],
  });
}

export function MouseBookDrag({ target, position, dragActive, dropReady }) {
  const { dropRect, sourceRect } = target;
  const folderState = dropReady ? "ready" : dragActive ? "active" : "waiting";
  return jsxs("g", {
    children: [
      jsxs("g", {
        "data-drop-state": folderState,
        transform: "translate(" + (dropRect.x - 8) + " " + (dropRect.y - 40) + ")",
        children: [
          jsx("rect", { width: 200, height: 160, rx: 5, className: "mouse-folder" }),
          jsx("text", { x: 12, y: 26, fontSize: 14, children: "My Documents" }),
          jsx("rect", { "data-target": target.id, x: 8, y: 40, width: 184, height: 112, rx: 3, className: "mouse-drop-content" }),
          !dragActive && jsx("text", {
            x: 100, y: 100, fontSize: 13, textAnchor: "middle", className: "mouse-drop-hint",
            children: "Thả tệp vào đây",
          }),
          dropReady && jsx("text", {
            x: 188, y: 26, fontSize: 13, textAnchor: "end", className: "mouse-drop-hint",
            children: "Thả ngay",
          }),
        ],
      }),
      dragActive && jsx("rect", { ...sourceRect, rx: 2, className: "mouse-file-origin" }),
      jsxs("g", {
        "data-object": true,
        "data-dragging": dragActive,
        transform: "translate(" + (position.x - 16) + " " + (position.y - 20) + ")",
        children: [
          jsxs("g", {
            className: "mouse-file-icon",
            children: [
              jsx("path", { d: "M0 0h22l10 10v30H0Z M22 0v10h10", className: "mouse-object" }),
              jsx("path", { d: "M7 18h18M7 25h18M7 32h12", stroke: "#63504b", strokeWidth: 2 }),
            ],
          }),
          jsx("text", { x: 16, y: 57, textAnchor: "middle", className: "mouse-file-caption", children: "Notes.doc" }),
        ],
      }),
    ],
  });
}

export function MouseBookDropEffect({ x, y }) {
  return jsxs("g", {
    className: "mouse-drop-effect",
    "data-drop-effect": true,
    "aria-hidden": true,
    pointerEvents: "none",
    transform: "translate(" + x + " " + y + ")",
    children: [
      jsx("circle", { r: 22 }),
      jsx("path", { d: "M-9 0l6 6 12-13" }),
    ],
  });
}
