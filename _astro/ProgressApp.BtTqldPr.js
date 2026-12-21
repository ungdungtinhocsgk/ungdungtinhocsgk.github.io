import { typingKeyLessonTitle } from "../desktop/typing-lessons.js";
import{t as e}from"./react.C1eXT9gT.js";import{A as t,a as n,i as r,n as i,t as a}from"./jsx-runtime.CNoT-NCB.js?v=mouse-score-1";import{n as o,t as s}from"./download.CfodS1hZ.js";var c=e(),l=a();const mouseLevels = {
  "mouse-move": "Mức 1 · Di chuyển chuột",
  "mouse-click": "Mức 2 · Nháy chuột",
  "mouse-double": "Mức 3 · Nháy đúp chuột",
  "mouse-right": "Mức 4 · Nháy nút phải",
  "mouse-drag": "Mức 5 · Kéo thả"
};
function lessonName(result) {
  const id = result.lessonId;
  if (result.toolId === "mouse" && Object.hasOwn(mouseLevels, id)) return mouseLevels[id];
  if (result.toolId === "typing") return typingKeyLessonTitle(id) ?? id ?? "Luyện gõ";
  return id ?? "—";
}
function toolName(tool) {
  return tool?.id === "mouse" ? "Mouse Skill" : tool?.title;
}
function u(){let[e,a]=(0,c.useState)(i.readResults),[u,d]=(0,c.useState)(``),[f,p]=(0,c.useState)(``),m=i.rawCorrupt(`results`);(0,c.useEffect)(()=>{let e=()=>a(i.readResults());return window.addEventListener(`storage`,e),()=>window.removeEventListener(`storage`,e)},[]);function h(){window.confirm(`Xóa lịch sử luyện tập trên trình duyệt này?`)&&(i.remove(`results`)?(a([]),p(`Đã xóa lịch sử luyện tập.`)):p(`Trình duyệt chưa cho phép xóa lịch sử.`))}return(0,l.jsxs)(`section`,{"aria-label":`Lịch sử luyện tập`,children:[(0,l.jsx)(`p`,{children:`Kết quả được lưu trên trình duyệt này. Máy dùng chung có thể hiển thị kết quả của người dùng trước.`}),i.unavailable()&&(0,l.jsx)(`p`,{role:`alert`,children:`Chưa lưu được trên máy này. Em vẫn có thể tải kết quả.`}),m!==void 0&&(0,l.jsxs)(`p`,{role:`alert`,children:[`Lịch sử bị hỏng hoặc thuộc phiên bản khác. `,(0,l.jsx)(`button`,{onClick:()=>s(`lich-su-goc.json`,new Blob([m],{type:`application/json`})),children:`Tải bản gốc`})]}),(0,l.jsxs)(`label`,{children:[`Công cụ `,(0,l.jsxs)(`select`,{value:u,onChange:e=>d(e.target.value),children:[(0,l.jsx)(`option`,{value:``,children:`Tất cả`}),t.filter(tool=>tool.id==="mouse"||tool.id==="typing"||e.some(result=>result.toolId===tool.id)).map(e=>(0,l.jsx)(`option`,{value:e.id,children:toolName(e)},e.id))]})]}),` `,(0,l.jsx)(`button`,{onClick:h,children:`Xóa lịch sử`}),(0,l.jsx)(`p`,{role:`status`,children:f}),(0,l.jsx)(`div`,{style:{overflowX:`auto`},role:`region`,"aria-label":`Bảng tiến độ có thể cuộn`,tabIndex:0,children:(0,l.jsxs)(`table`,{children:[(0,l.jsx)(`thead`,{children:(0,l.jsx)(`tr`,{children:[`Ngày`,`Công cụ`,`Bài/mức`,`Trạng thái`,`Kết quả`,`Thời gian`,`Tải`].map(e=>(0,l.jsx)(`th`,{scope:`col`,children:e},e))})}),(0,l.jsx)(`tbody`,{children:e.filter(e=>!u||e.toolId===u).map(e=>(0,l.jsxs)(`tr`,{children:[(0,l.jsx)(`td`,{children:new Date(e.endedAt).toLocaleString(`vi`)}),(0,l.jsx)(`td`,{children:toolName(t.find(t=>t.id===e.toolId))}),(0,l.jsx)(`td`,{children:lessonName(e)}),(0,l.jsx)(`td`,{children:{completed:`Hoàn thành`,stopped:`Dừng giữa chừng`,failed:`Không hoàn thành`}[e.outcome]}),(0,l.jsx)(`td`,{children:n(e)}),(0,l.jsx)(`td`,{children:r(e.elapsedActiveMs)}),(0,l.jsx)(`td`,{children:(0,l.jsx)(`button`,{onClick:()=>o(e.toolId+`-`+e.attemptId+`.json`,e),children:`Tải JSON`})})]},e.attemptId))})]})})]})}export{u as default};