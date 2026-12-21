import { t as react } from "../_astro/react.C1eXT9gT.js";
import { t as jsxRuntime } from "../_astro/jsx-runtime.CNoT-NCB.js";

const { jsx, jsxs } = jsxRuntime();
const keyRows = [
  ["`", ..."1234567890", "-", "=", "←"],
  ["Tab", ..."qwertyuiop", "[", "]", "\\"],
  ["Caps", ..."asdfghjkl;", "'", "Enter"],
  ["Shift", ..."zxcvbnm,./", "Shift"],
  ["Ctrl", "⊞", "Alt", " ", "Alt", "⊞", "Ctrl"]
];
const courses = {
  "key-02":"HomeKeys-Qwerty", "key-03":"UpperKeys-Qwerty",
  "key-04":"LowerKeys-Qwerty", "key-05":"NumericKeys-Qwerty",
  "key-06":"Normal-Qwerty"
};
function keyLabel(key) {
  return key === " " ? "Dấu cách" : key.length > 1 ? key : key.toUpperCase();
}

const fingers = ["1qaz","2wsx","3edc","45rfvtgb"," ","67yhnujm","8ik,","9ol.","0p;/"];
function fingerOf(key) {
  return key ? fingers.findIndex(group => group.includes(key)) : -1;
}

function Hand({right, currentKey}) {
  const active = fingerOf(currentKey);
  return jsxs("svg", {
    viewBox:"0 0 100 110", className:"typing-hand", "aria-hidden":true,
    children:[jsxs("g",{transform:right?"translate(100 0) scale(-1 1)":undefined, children:[
      jsx("path",{d:"M8 56H73V73L88 67L72 99L62 108H25L11 85Z",fill:"#ffbe92"}),
      ...[31,15,6,13,51].map((y,i)=>jsx("rect",{
        x:i===4?74:8+17*i,y,width:14,height:i===4?42:72-y,rx:7,
        transform:i===4?"rotate(32 81 72)":undefined,
        fill:(right?8-i:i)===active?"#baff36":"#ffbe92",
        stroke:"#71352d",strokeWidth:1.5
      },i))
    ]})]
  });
}
function TypingKeyboard({ currentKey }) {
  return jsx("div", {
    className: "classroom-keyboard",
    "aria-hidden": true,
    children: keyRows.map(row => jsx("div", {
      className: "classroom-keyboard-row",
      children: row.map((key,i) => jsx("kbd", {
        "data-current": key === currentKey, "data-wide":key.length>1,
        className: key === " " ? "classroom-space" : key === "f" || key === "j" ? "classroom-home-key" : undefined,
        children: keyLabel(key),
      }, i)),
    }, row[0])),
  });
}

function metric(label, value) {
  return jsxs("div", {
    children: [jsx("dt", { children: label }), jsx("dd", { children: value })],
  });
}

export function TypingClassroom({
  lessons, lesson, progress, expectedFinger, status, elapsed, feedback, inputRef, formatTime,
  onKeyDown, onSelect, onStart, onPause, onResume, onReset,
}) {
  const [student, setStudent] = react().useState("");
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
  const hint = completed ? (student.trim() ? student.trim()+" đã hoàn thành bài." : "Đã hoàn thành bài.")
    : status === "paused" ? "Bài đã tạm dừng."
      : feedback || (status === "running" ? "Gõ phím đang sáng. Em có thể nháy vào dòng phím nếu mất dấu chọn." : "Đặt tay trên bàn phím, rồi bấm Bắt đầu.");

  return jsxs("section", {
    className: "typing-classroom",
    "aria-label": "Bài luyện gõ lớp 3",
    onKeyDown(event) {
      if (event.key === "Escape" && status === "running") onPause();
    },
    children: [
      jsxs("aside", {
        className: "classroom-lessons",
        children: [
          jsxs("label",{children:["User Name",jsx("input",{type:"text",value:student,onChange:event=>setStudent(event.target.value),placeholder:"Tên gọi",autoComplete:"off",maxLength:22,disabled:locked})]}),
          jsx("button",{className:"typing-practice",disabled:locked,
            onClick:e=>{
              const course=e.currentTarget.parentNode.querySelector("select");
              course.focus();
              if (typeof course.showPicker==="function" && window.top===window) course.showPicker();
            },children:"Typing Practice"}),
          jsxs("label",{children:["Course",jsx("select",{
            value:lesson.id,disabled:locked,onChange:event=>onSelect(event.target.value),
            children:lessons.map(item=>jsx("option",{value:item.id,children:courses[item.id] ? courses[item.id]+" · "+item.title : item.title},item.id))
          })]}),
          jsx("p",{children:lesson.description}),
          jsxs("div",{className:"hand-pair",children:[jsx(Hand,{currentKey}),jsx(Hand,{right:true,currentKey})]}),
          jsx("div",{className:"hand-label",children:expectedFinger || "Đã xong"})
        ]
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
                ],
              }),
            ],
          }),
          jsxs("div", {
            className: "classroom-exercise",
            children: [
              jsx("p", { className: "classroom-hint", role: "status", children: hint }),
              jsx("strong",{children:"Nội dung cần gõ"}),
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
              jsx("strong",{children:"Nội dung đã gõ"}),
              jsx("div",{className:"typed",children:lesson.target.slice(0,cursor).replaceAll(" ","␣")}),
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
              metric("Bài luyện", (lessonIndex+1)+"/"+lessons.length),
              metric("Phím đúng", cursor + "/" + lesson.target.length),
              metric("Chính xác", accuracy),
              metric("Từ/phút", speed==="–" ? "–" : Math.round(12000*cursor/elapsed)),
              metric("Phím/phút", speed),
              metric("Thời gian", formatTime(elapsed)),
            ],
          }),
        ],
      }),
    ],
  });
}
