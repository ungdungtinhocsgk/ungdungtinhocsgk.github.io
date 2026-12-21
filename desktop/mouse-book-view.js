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
          jsx("p", { children: "Nháy vào vùng luyện hoặc nhấn một phím để bắt đầu. N chuyển mức, F2 về đầu, Q đóng bài." }),
          jsx("p", { children: "Mỗi mức có 10 lượt. Thao tác nhanh và chính xác để đạt điểm cao." }),
          jsx("p", { children: "Màn hình cảm ứng dùng được ở mức 2 và 5. Dùng chuột để luyện đủ 5 mức." }),
        ],
      }),
    ],
  });
}

function MouseBookPrompt({
  status, lesson, result, elapsed, completedCount, totalLevels, total, recentTotals, isFinal, onReset, onNext,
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
    if (isFinal) {
      heading = "Tổng điểm " + total + " / " + (completedCount * 1000);
      message = completedCount === totalLevels
        ? "Em đã hoàn thành 5 mức. Hãy ghi tổng điểm vào vở."
        : "Em đã luyện " + completedCount + "/5 mức. Điểm chỉ tính các mức đã hoàn thành.";
    }
    actions = isFinal ? jsxs("div", {
      className:"mouse-final",
      children:[
        recentTotals.length > 0 && jsxs("table", {
          "aria-label":"Ba lần luyện đủ 5 mức gần nhất",
          children:jsx("tbody",{children:[
            jsxs("tr",{children:[jsx("th",{children:"Lần luyện tập"}),...[1,2,3].map(n=>jsx("th",{children:n},n))]},"tries"),
            jsxs("tr",{children:[jsx("th",{children:"Tổng điểm"}),...[0,1,2].map(n=>jsx("td",{children:recentTotals[n]??"–"},n))]},"scores")
          ]})
        }),
        jsxs("div", {className:"mouse-book-result-actions", children:[
          jsx("button",{onClick:onReset,children:"Luyện lại (F2)"}),
          jsx("button",{onClick:()=>document.querySelector(".window-close-link")?.click(),children:"Thoát (Q)"})
        ]})
      ]
    }) : jsxs("div", {
      className: "mouse-book-result-actions",
      children: [
        jsx("button", { type: "button", onClick: onNext, children: "Mức tiếp theo" }),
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
  result, elapsed, completedCount, totalLevels, total, recentTotals, onStart, onPause, onResume,
  onSkip, onNext, onReset, onFullscreen, onKeyDown, children,
}) {
  const isFinal = lesson.number === totalLevels;
  const isComplete = status === "completed";
  const startAction = status === "running" ? onPause : status === "paused" ? onResume : isFinal && isComplete ? onReset : onStart;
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
          jsx(MouseBookPrompt, { status, lesson, result, elapsed, completedCount, totalLevels, total, recentTotals, isFinal, onReset, onNext }),
          jsx("p", { className: "mouse-book-feedback", role: "status", children: feedback }),
        ],
      }),
      jsxs("dl", {
        className: "mouse-book-hud",
        "aria-label": "Điểm và tiến độ",
        children: [
          jsxs("div", { children: [jsx("dt", { children: "Điểm" }), jsx("dd", { children: score?.score ?? "–" })] }),
          jsxs("div", { children: [jsx("dt", { children: "Xếp loại" }), jsx("dd", { children: score?.rating ?? "–" })] }),
          jsxs("div", { children: [jsx("dt", { children: "Lượt xong" }), jsx("dd", { children: hits + "/" + targetCount })] }),
        ],
      }),
    ],
  });
}

export function MouseBookDrag({ target, position }) {
  const { dropRect, sourceRect } = target;
  return jsxs("g", {
    children: [
      jsxs("g", {
        "data-drop-state": "waiting",
        transform: "translate(" + (dropRect.x - 8) + " " + (dropRect.y - 40) + ")",
        children: [
          jsx("rect", { width: 200, height: 160, rx: 5, className: "mouse-folder" }),
          jsx("text", { x: 12, y: 26, fontSize: 14, children: "My Documents" }),
          jsx("rect", { "data-target": target.id, x: 8, y: 40, width: 184, height: 112, rx: 3, className: "mouse-drop-content" }),
          jsx("text", {
            x: 100, y: 100, fontSize: 13, textAnchor: "middle", className: "mouse-drop-hint mouse-drop-idle",
            children: "Thả tệp vào đây",
          }),
          jsx("text", {
            x: 188, y: 26, fontSize: 13, textAnchor: "end", className: "mouse-drop-hint mouse-drop-ready",
            children: "Thả ngay",
          }),
        ],
      }),
      jsx("rect", { ...sourceRect, rx: 2, className: "mouse-file-origin" }),
      jsxs("g", {
        "data-object": true,
        transform: "translate(" + (position.x - 16) + " " + (position.y - 20) + ")",
        children: [
          jsx("path", { d: "M0 0h22l10 10v30H0Z M22 0v10h10", className: "mouse-object" }),
          jsx("path", { d: "M7 18h18M7 25h18M7 32h12", stroke: "#63504b", strokeWidth: 2 }),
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
