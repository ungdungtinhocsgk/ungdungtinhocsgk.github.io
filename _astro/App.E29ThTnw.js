import { MouseBookDropEffect, MouseBookDrag, MouseBookView } from "../desktop/mouse-book-view.js?v=4";
import { bindMouseBookDrag, drawMouseBookDrag } from "../desktop/mouse-book-drag.js?v=2";
import { scoreMouseStage, summarizeMouseScore } from "../desktop/mouse-score.js";
import{t as e}from"./react.C1eXT9gT.js";import{D as t,i as n,t as r}from"./jsx-runtime.CNoT-NCB.js";import{i,r as a,t as o}from"./rng.B6OwoS1n.js";import{t as s}from"./ToolShell.Cfz4UCKD.js";import{n as c,t as l}from"./tools.BycMwjAN.js";import{t as u}from"./coordinates.BV973Npn.js";import{n as d}from"./download.CfodS1hZ.js";import{t as f}from"./useSessionClock.B73AN6hS.js";var p=e(),m=[64,56,48,40,36,32,28,24,20,16],h=480,g=e=>({x:e.x+e.width/2,y:e.y+e.height/2}),_=e=>({x:e.x/640,y:e.y/h}),v=(e,t)=>t.x>=e.x&&t.x<=e.x+e.width&&t.y>=e.y&&t.y<=e.y+e.height,y=[[40,70,320,220],[70,330,300,80],[550,70,100,220]].map(([e,t,n,r])=>{let i={x:e,y:t,width:32,height:40},a={x:n+8,y:r+40,width:184,height:112};return{sourceRect:i,dropRect:a,source:_(g(i)),center:_(g(a)),diameter:0}});function b(e,t){return e.x+e.width+8<=t.x||t.x+t.width+8<=e.x||e.y+e.height+8<=t.y||t.y+t.height+8<=e.y}function x(e){let t=i(e.seed),n=t=>e.lessonId+`-`+(t+1);if(e.lessonId===`mouse-drag`){let r=[];for(;r.length<e.targetCount;){let e=a(y,t);r.at(-1)===e[0]&&([e[0],e[1]]=[e[1],e[0]]),r.push(...e)}return r.slice(0,e.targetCount).map((e,t)=>({...e,id:n(t)}))}let r;return m.map((e,i)=>{let a=616-e,o=420-e,s=(t,n)=>({x:t,y:n,width:e,height:e}),c;for(let e=0;e<20;e++){let e=s(24+t()*(a-24),48+t()*(o-48));if(!r||b(r,e)){c=e;break}}if(!c&&r){let e=g(r);c=[s(24,48),s(a,48),s(24,o),s(a,o)].filter(e=>b(r,e)).sort((t,n)=>Math.hypot(g(n).x-e.x,g(n).y-e.y)-Math.hypot(g(t).x-e.x,g(t).y-e.y))[0]}if(!c)throw Error(`Không có vị trí hợp lệ cho mục tiêu kế tiếp.`);return r=c,{id:n(i),center:_(g(c)),diameter:e,targetRect:c}})}var S={"mouse-move":{title:`Di chuyển chuột`,instruction:`Đưa mũi tên vào vòng tròn và giữ yên 350 ms.`},"mouse-click":{title:`Nháy chuột`,instruction:`Nháy nút chính một lần vào vòng tròn.`},"mouse-double":{title:`Nháy đúp chuột`,instruction:`Nháy đúp nút chính vào vòng tròn.`},"mouse-right":{title:`Nháy nút phải`,instruction:`Nhấn và thả nút phải trong vòng tròn. Hãy thả phím Shift.`},"mouse-drag":{title:`Kéo thả`,instruction:`Kéo vật tròn và thả trọn vào đích.`}},C=[.25,.5,.75].flatMap(e=>[.25,.5,.75].map(t=>({x:t,y:e}))),w=C.flatMap(e=>C.filter(t=>Math.hypot((t.x-e.x)*800,(t.y-e.y)*480)>=240).map(t=>({center:e,source:t})));function ee(e,t,n,r=!1){if(t===`touch-practice`&&e!==`mouse-click`&&e!==`mouse-drag`)throw Error(`Bài này cần chuột hoặc trackpad.`);if(r&&t===`mouse`)return{lessonId:e,inputMode:t,seed:n,targetCount:10,bookMode:!0,moveDwellMs:0,transitionLockMs:0,targetDiameters:[],dragObjectDiameter:32,dragZoneDiameter:0};let i=t===`touch-practice`;return{lessonId:e,inputMode:t,seed:n,targetCount:12,moveDwellMs:350,transitionLockMs:120,targetDiameters:i?[160,160,160]:[64,48,36],dragObjectDiameter:i?112:32,dragZoneDiameter:i?224:96}}function T(e,t=800){return{x:e.x*t,y:e.y*480}}function E(e){return e.x>=0&&e.x<=800&&e.y>=0&&e.y<=480}function D(e,t,n){let r=T(t);return E(e)&&(e.x-r.x)**2+(e.y-r.y)**2<=(n/2)**2}function O(e,t){return t.targetRect?v(t.targetRect,e):D(e,t.center,t.diameter)}function k(e){if(e.bookMode)return x(e);let t=i(e.seed);if(e.lessonId===`mouse-drag`)return Array.from({length:e.targetCount},(n,r)=>({...w[Math.floor(t()*w.length)],id:`target-`+r,diameter:e.dragZoneDiameter}));let n=[];for(;n.length<e.targetCount;){let e=a(C,t);n.at(-1)===e[0]&&([e[0],e[1]]=[e[1],e[0]]),n.push(...e)}return n.slice(0,e.targetCount).map((t,n)=>({center:t,id:`target-`+n,diameter:e.targetDiameters[Math.floor(n/4)]}))}function te(e,t,n=k(t)){return{runId:e,config:t,targets:n,status:`running`,targetIndex:0,successes:0,attempts:0,misses:0,
  ...(t.bookMode ? { bookScore: { total: 0, activeTimeMs: 0, misses: 0 } } : {}),
  hoverStartedAtMs:null,transitionUntilMs:0,press:null,drag:null,lastFeedback:`none`}}function A(e,t){let n=e.successes+1;return{...e,successes:n,targetIndex:e.targetIndex+1,
  ...(e.bookScore ? { bookScore: scoreMouseStage(e.bookScore, t, e.misses) } : {}),
  hoverStartedAtMs:null,lastFeedback:`success`,status:n===e.config.targetCount?`completed`:`running`,transitionUntilMs:t+e.config.transitionLockMs}}function ne(e,t){if(e.runId!==t.runId)return e;if(t.type===`RESUME`)return e.status===`paused`?{...e,status:`running`}:e;if(e.status!==`running`)return e;if(t.type===`PAUSE`)return{...e,status:`paused`,hoverStartedAtMs:null,press:null,drag:null};if(t.type===`HOVER_LEAVE`)return e.hoverStartedAtMs===null?e:{...e,hoverStartedAtMs:null};if(t.nowMs<e.transitionUntilMs)return e;if(t.type===`TRY_ACTION`){if(e.config.lessonId===`mouse-move`||e.targets[e.targetIndex]?.id!==t.targetId)return e;let n={...e,attempts:e.attempts+1};return t.hit?A(n,t.nowMs):{...n,misses:e.misses+1,lastFeedback:`miss`}}return e.config.lessonId===`mouse-move`?t.type===`HOVER_ENTER`&&e.config.moveDwellMs===0?A(e,t.nowMs):t.type===`HOVER_ENTER`&&e.hoverStartedAtMs===null?{...e,hoverStartedAtMs:t.nowMs}:t.type===`TICK`&&e.hoverStartedAtMs!==null&&t.nowMs-e.hoverStartedAtMs>=e.config.moveDwellMs?A(e,t.nowMs):e:e}function re(e){let t=e.config.lessonId===`mouse-move`;return{practiceMode:e.config.inputMode,completedTargets:e.successes,targetCount:e.config.targetCount,...(summarizeMouseScore(e) ?? {}),attempts:t?null:e.attempts,misses:t?null:e.misses,accuracyPct:t||e.attempts===0?null:100*e.successes/e.attempts}}function j(e,t,n){if(!e.source)return null;let r=T(e.source,e.sourceRect?640:800);return{targetId:e.id,pointerId:t,objectCenter:e.source,grabOffset:{x:n.x-r.x,y:n.y-r.y}}}function M(e,t,n=800){return{...e,objectCenter:{x:(t.x-e.grabOffset.x)/n,y:(t.y-e.grabOffset.y)/480}}}function containsBookFile(icon, point) {
  const caption = { x: icon.x - 17, y: icon.y + icon.height, width: icon.width + 34, height: 20 };
  return v(icon, point) || v(caption, point);
}
function insideBookDropArea(rect, pointer, tolerance = 0) {
  return pointer.x >= rect.x - tolerance && pointer.x <= rect.x + rect.width + tolerance
    && pointer.y >= rect.y - tolerance && pointer.y <= rect.y + rect.height + tolerance;
}
function N(e,t,n,r,tolerance){
  if(n.dropRect) return insideBookDropArea(n.dropRect, t, tolerance);
  let i=T(M(e,t).objectCenter),a=T(n.center),o=(r.dragZoneDiameter-r.dragObjectDiameter)/2;return E(t)&&Math.hypot(i.x-a.x,i.y-a.y)<=o}function ie({read:e,dispatch:t,showDrag:n,info:r}){let i=null,a=null,o=null,previousDoublePress=null;function s(e,n){t({type:n,runId:e.state.runId,nowMs:e.nowMs})}function c(t){(t===void 0||i?.pointerId===t)&&(i=null),(t===void 0||a?.pointerId===t)&&(a=null),(t===void 0||previousDoublePress?.pointerId===t)&&(previousDoublePress=null),o&&(t===void 0||o.pointerId===t)&&(o=null,n(null));let r=e();r&&s(r,`HOVER_LEAVE`)}function l(e,n,r){t({type:`TRY_ACTION`,runId:e.state.runId,nowMs:e.nowMs,targetId:n,hit:r})}return{down(t){let l=e();if(!l||!t.isPrimary)return!1;let{state:u,nowMs:d}=l,f=u.targets[u.targetIndex];if(!f)return!1;let{lessonId:p,inputMode:m}=u.config,h=t.pointerType===`mouse`;if(m===`mouse`&&!h)return c(),r(u.config.bookMode ? "Bài theo sách cần chuột hoặc trackpad. Bài Luyện chạm có trong công cụ Luyện chuột." :
  p===`mouse-double`||p===`mouse-right`?`Bạn đang dùng cảm ứng hoặc bút. Cần chuột hoặc trackpad.`:`Bạn đang dùng cảm ứng hoặc bút. Hãy chọn Luyện chạm để thực hành.`),!1;let g=t.pointerType;if(g!==`mouse`&&g!==`touch`&&g!==`pen`||m===`touch-practice`&&h)return!1;if(p===`mouse-move`)return s(l,`HOVER_LEAVE`),!1;if(d<u.transitionUntilMs)return!1;if(p===`mouse-right`&&t.button!==2)return r(`Hãy dùng nút phải.`),!1;if(t.button!==(p===`mouse-right`?2:0))return!1;if(p===`mouse-double`&&h)return a={
  runId: u.runId, pointerId: t.pointerId, targetId: f.id,
  startedInside: O(t.point, f), endedInside: false,
},!1;if(p===`mouse-drag`){if(!f.source||!(f.sourceRect?containsBookFile(f.sourceRect,t.point):D(t.point,f.source,u.config.dragObjectDiameter)))return!1;let e=j(f,t.pointerId,t.point);return e?(o={...e,runId:u.runId},n(o,t.point),!0):!1}return i={runId:u.runId,pointerId:t.pointerId,pointerType:g,button:t.button,targetId:f.id,startPoint:{x:t.point.x/(u.config.bookMode?640:800),y:t.point.y/480}},!1},move(t){let r=e();if(!r||!t.isPrimary)return;let{state:i}=r,a=i.targets[i.targetIndex];a&&(i.config.lessonId===`mouse-move`&&s(r,t.pointerType===`mouse`&&t.buttons===0&&O(t.point,a)?`HOVER_ENTER`:`HOVER_LEAVE`),o&&o.runId===i.runId&&o.pointerId===t.pointerId&&(o={...M(o,t.point,i.config.bookMode?640:800),runId:i.runId},n(o,t.point)))},up(t){let r=e();if(!r||!t.isPrimary)return!1;let{state:s}=r,c=s.targets[s.targetIndex];if(!c)return!1;if(a&&a.runId===s.runId&&a.pointerId===t.pointerId&&t.button===0&&(a.endedInside=a.targetId===c.id&&O(t.point,c)),o&&o.runId===s.runId&&o.pointerId===t.pointerId&&t.button===0){let e=o;return o=null,l(r,e.targetId,N(e,t.point,c,s.config,t.dropTolerance)),n(null),!0}if(s.config.lessonId===`mouse-right`&&i?.runId===s.runId&&i.pointerId===t.pointerId&&t.button===2){let e=i;i=null;let n={x:e.startPoint.x*(s.config.bookMode?640:800),y:e.startPoint.y*480};l(r,e.targetId,O(n,c)&&O(t.point,c))}return!1},click(clickCount, point) {
  const run = e();
  if (!run || clickCount === 0) return;
  const { state } = run;
  if (state.config.lessonId === "mouse-double") {
    if (clickCount % 2 === 1) previousDoublePress = a;
    return;
  }
  if (state.config.lessonId !== "mouse-click") return;
  const press = i;
  i = null;
  const target = state.targets[state.targetIndex];
  if (!press || press.runId !== state.runId || !target) return;
  const start = T(press.startPoint, state.config.bookMode ? 640 : 800);
  const hit = O(start, target) && O(point, target);
  // A rapid follow-up click can strike the previous target after it has moved.
  if (press.pointerType === "mouse" && clickCount > 1 && !hit) return;
  l(run, press.targetId, hit);
},
dblclick(button, point) {
  const run = e();
  const first = previousDoublePress;
  const second = a;
  previousDoublePress = null;
  a = null;
  if (!run || run.state.config.lessonId !== "mouse-double" || button !== 0) return;
  const { state } = run;
  const target = state.targets[state.targetIndex];
  if (!target || second?.runId !== state.runId || second.targetId !== target.id) return;
  const hit = first?.runId === state.runId && first.targetId === target.id
    && first.startedInside && first.endedInside
    && second.startedInside && second.endedInside && O(point, target);
  l(run, target.id, hit);
},leave(){let t=e();t&&s(t,`HOVER_LEAVE`)},cancel:c}}var P=r(),F=Object.keys(S);

function I({onResult:e}){let[r]=(0,p.useState)(()=>t(`mouse`,new URLSearchParams(location.search))),i=r?.uiProfileId===`mouse-vn-primary`,[a,m]=(0,p.useState)(!1),[h,g]=(0,p.useState)(!1),_=i?640:800,[v,y]=(0,p.useState)(()=>{let e=c(new URLSearchParams(location.search),`lesson`);return F.find(t=>t===e)??`mouse-move`}),[b,x]=(0,p.useState)(`mouse`),[C,w]=(0,p.useState)(),[E,D]=(0,p.useState)(),[O,k]=(0,p.useState)(null),[A,j]=(0,p.useState)(``),M=(0,p.useRef)(null),N=(0,p.useRef)(null),I=(0,p.useRef)(null),L=(0,p.useRef)(null),R=(0,p.useRef)(e);
const [completedBookLevels, setCompletedBookLevels] = (0,p.useState)([]);
const [dropEffect, setDropEffect] = (0,p.useState)(null);
(0,p.useEffect)(() => {
  if (i && document.activeElement === document.body) N.current?.focus({ preventScroll: true });
}, [i]);
(0,p.useEffect)(()=>{R.current=e},[e]),(0,p.useEffect)(()=>{if(!i)return;let e=()=>g(document.fullscreenElement===M.current);return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[i]);let z=f((e,t)=>B({type:`TICK`,runId:t,nowMs:e}));function B(e){let t=L.current,n=z.current.current;if(!t||!n||n.id!==e.runId||e.type!==`PAUSE`&&n.clock.status()!==`running`)return;let i=ne(t,e);if(t===i||(L.current=i,w(i),(e.type===`TRY_ACTION`||i.successes!==t.successes)&&j(``),i.status!==`completed`))return;z.update(n.id,`complete`);let a={toolId:`mouse`,schemaVersion:1,contentVersion:1,startedAt:n.startedAt,endedAt:new Date().toISOString(),attemptId:n.id,elapsedActiveMs:n.clock.nowActiveMs(),lessonId:i.config.lessonId,seed:i.config.seed,...i.config.bookMode&&r?{bookProfileId:r.bookProfileId,uiProfileId:r.uiProfileId,referenceId:r.referenceId}:{},inputMode:i.config.inputMode===`mouse`?`mouse`:`touch`,outcome:`completed`,stats:re(i)};if (i.config.bookMode) {
  setCompletedBookLevels(levels => levels.includes(i.config.lessonId) ? levels : [...levels, i.config.lessonId]);
}
D(a),R.current(a)}let[V]=(0,p.useState)(()=>ie({read:()=>{let e=L.current,t=z.current.current;return!e||t?.clock.status()!==`running`?null:{state:e,nowMs:t.clock.nowActiveMs()}},dispatch:B,showDrag: (drag, pointer) => {
  if (!i) {
    k(drag);
    return;
  }
  const run = L.current;
  const target = run?.targets[run.targetIndex];
  const position = target?.source && T(drag?.objectCenter ?? target.source, 640);
  const ready = drag && pointer && target?.dropRect && insideBookDropArea(target.dropRect, pointer);
  drawMouseBookDrag(N.current, target, position, !!drag, !!ready);
},info:j}));function H(){let e=I.current;I.current=null,e!==null&&N.current?.hasPointerCapture(e)&&N.current.releasePointerCapture(e)}function U(){V.cancel(),H()}let ae=(0,p.useEffectEvent)(()=>{let e=L.current,t=z.current.current;e&&t&&(z.status===`paused`?(U(),B({type:`PAUSE`,runId:t.id,nowMs:t.clock.nowActiveMs()})):z.status===`running`&&e.status===`paused`&&B({type:`RESUME`,runId:t.id,nowMs:t.clock.nowActiveMs()}))});(0,p.useEffect)(()=>{ae()},[z.status]),(0,p.useEffect)(()=>{let e=N.current;if(!e||typeof ResizeObserver>`u`)return;let { width, height } = e.getBoundingClientRect();
let n = new ResizeObserver(([entry]) => {
  const bounds = entry.contentRect;
  if (bounds.width !== width || bounds.height !== height) {
    width = bounds.width;
    height = bounds.height;
    V.cancel();let r=I.current;I.current=null,r!==null&&e.hasPointerCapture(r)&&e.releasePointerCapture(r)}});return n.observe(e),()=>{n.disconnect();let t=I.current;I.current=null,t!==null&&e.hasPointerCapture(t)&&e.releasePointerCapture(t)}},[V]);function W(lesson = v) {
  const attempt = z.start();
  if (!attempt) return;
  const run = te(attempt.id, ee(lesson, b, o(), i));
  L.current = run;
  w(run);
  D(undefined);
  j("");
  setDropEffect(null);
  if (!i) N.current?.scrollIntoView({ block: "center" });
  N.current?.focus({ preventScroll: true });
}function G(){U(),z.reset(),L.current=null,w(void 0),D(void 0),j(``),setDropEffect(null)}async function oe(){if(document.fullscreenElement===M.current)await document.exitFullscreen();else if(a)m(!1);else try{if(!M.current?.requestFullscreen)throw Error();await M.current.requestFullscreen(),N.current?.focus()}catch{m(!0),N.current?.focus()}}function K(e){let t=F[F.indexOf(v)+1];t&&(G(),y(t),e?W(t):N.current?.focus({preventScroll:!0}))}function resetBook() {
  G();
  y(F[0]);
  setCompletedBookLevels([]);
  N.current?.focus({ preventScroll: true });
}

function pauseBook() {
  if (z.attempt) z.update(z.attempt.id, "pause");
}

function resumeBook() {
  if (z.attempt) z.update(z.attempt.id, "resume");
  N.current?.focus({ preventScroll: true });
}

function handleBookKey(event) {
  if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  const key = event.key.toLowerCase();
  if (key === "escape" && z.status === "running" && !document.fullscreenElement) {
    pauseBook();
    return;
  }
  if (["tab", "escape", "shift", "control", "alt", "meta"].includes(key)) return;
  if (key === "q") {
    event.preventDefault();
    document.querySelector(".window-close-link")?.click();
  } else if (key === "n") {
    if (v === F.at(-1)) return;
    event.preventDefault();
    K(false);
  } else if (event.target !== N.current) {
    return;
  } else if (z.status === "idle") {
    event.preventDefault();
    W();
  } else if (z.status === "completed" && v !== F.at(-1)) {
    event.preventDefault();
    K(true);
  }
}

function q(e, board = e.currentTarget){let t=u(board,e.clientX,e.clientY);if(t)return{point:t,pointerId:e.pointerId,pointerType:e.pointerType,button:e.button,buttons:e.buttons,isPrimary:e.isPrimary}}function J(e,t){let n=u(e.currentTarget,e.clientX,e.clientY);n&&(t?V.dblclick(e.button,n):V.click(e.detail,n))}let Y=C?.config.lessonId??v,X=C?.targets[C.targetIndex],Z=X&&T(X.center,_),Q=X?.source&&T(O?.objectCenter??X.source,_);
const levelIndex = F.indexOf(Y);
const instruction = [
  "Đưa trỏ chuột vào ô màu.",
  "Nháy nút chính một lần vào ô màu.",
  "Nháy đúp nút chính vào ô màu.",
  "Nháy nút phải vào ô màu.",
  "Kéo Notes.doc vào vùng nội dung My Documents.",
][levelIndex];
const feedback = A || (C?.lastFeedback === "miss" ? "Chưa trúng. Em thử lại nhé."
  : C?.lastFeedback === "success" ? "Đúng rồi!" : "");
const saveResult = () => E && d("luyen-chuot-" + E.attemptId + ".json", E);
function captureDrag(event) {
  const pointer = q(event);
  if (!pointer || !V.down(pointer)) return;
  I.current = pointer.pointerId;
  event.currentTarget.setPointerCapture(pointer.pointerId);
}

function releaseDrag(event, board = event.currentTarget) {
  const pointer = q(event, board);
  const run = L.current;
  const target = run?.targets[run.targetIndex];
  if (!pointer) return;
  if (i && target?.dropRect) {
    const folder = board.querySelector('[data-drop-state="ready"]');
    const dropTarget = folder?.querySelector("[data-target]");
    // Allow a small release movement at the edge of an already highlighted folder.
    if (dropTarget?.dataset.target === target.id) {
      const matrix = board.getScreenCTM();
      const scale = matrix && Math.hypot(matrix.a, matrix.b);
      if (scale > 0) pointer.dropTolerance = 3 / scale;
    }
  }
  if (!V.up(pointer)) return;
  H();
  if (i && target?.dropRect && L.current.successes > run.successes) {
    setDropEffect({ ...g(target.dropRect), id: target.id });
  }
}
const isBookDrag = i && Y === "mouse-drag";
const bookDrop = (0,p.useEffectEvent)((event, board) => releaseDrag(event, board));
(0,p.useEffect)(() => {
  const svg = N.current;
  if (!isBookDrag || !svg) return;
  return bindMouseBookDrag(svg, {
    start(event) {
      const pointer = q(event, svg);
      const started = !!pointer && V.down(pointer);
      if (started) event.preventDefault();
      return started;
    },
    move(event) {
      const pointer = q(event, svg);
      if (pointer) V.move(pointer);
    },
    end: event => bookDrop(event, svg),
    cancel: () => V.cancel(),
  });
}, [isBookDrag, V]);
const board = (0,P.jsxs)(`svg`,{id:i?`mouse-book-board`:void 0,ref:N,tabIndex:i?0:-1,"data-dragging":i ? "false" : undefined,"aria-label":`Vùng luyện thao tác`,viewBox:`0 0 ${_} 480`,className:Y===`mouse-drag`&&z.status===`running`?`mouse-drag`:``,onPointerDown:isBookDrag?undefined:captureDrag,
onPointerMove:isBookDrag?undefined:e=>{let t=q(e);t&&V.move(t)},
onPointerUp:isBookDrag?undefined:e=>releaseDrag(e),
onPointerLeave:isBookDrag?undefined:V.leave,
onPointerCancel:isBookDrag?undefined:e=>{V.cancel(e.pointerId),I.current===e.pointerId&&H()},
onLostPointerCapture:isBookDrag?undefined:e=>{I.current===e.pointerId&&(I.current=null,V.cancel(e.pointerId))},onClick:e=>{i&&z.status===`idle`&&e.detail===1?W():i&&z.status===`completed`&&e.detail===1?K(!0):J(e,!1)},onDoubleClick:e=>J(e,!0),onContextMenu:e=>{Y===`mouse-right`&&z.status===`running`&&e.preventDefault()},onDragStart:e=>e.preventDefault(),children:[!i&&z.status===`idle`&&(0,P.jsxs)(`g`,{pointerEvents:`none`,children:[(0,P.jsx)(`circle`,{cx:`400`,cy:`240`,r:`34`,className:`mouse-target`}),(0,P.jsx)(`path`,{d:`M445 260l28 50 6-19 21-6z`,fill:`#25466f`})]}),C&&C.lastFeedback===`success`&&z.status===`running`&&(0,P.jsx)(`text`,{className:`mouse-success`,x:`36`,y:`52`,pointerEvents:`none`,"aria-hidden":`true`,children:`✓`},C.successes),X&&Z&&z.status===`running`&&(0,P.jsxs)(`g`,{pointerEvents:`none`,children:[X.targetRect&&(0,P.jsx)(`rect`,{"data-target":X.id,...X.targetRect,className:`mouse-target`}),isBookDrag && Q && (0,P.jsx)(MouseBookDrag, { target: X, position: Q }, X.id),!i&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`circle`,{"data-target":X.id,cx:Z.x,cy:Z.y,r:X.diameter/2,className:`mouse-target`}),Q&&(0,P.jsx)(`circle`,{"data-object":!0,cx:Q.x,cy:Q.y,r:C.config.dragObjectDiameter/2,className:`mouse-object`})]})]}),
  dropEffect && z.status === "running" && (0,P.jsx)(MouseBookDropEffect, dropEffect, dropEffect.id),
]});

if (i) {
  return (0,P.jsx)(MouseBookView, {
    frameRef: M, expanded: a, fullscreen: h, status: z.status,
    lesson: { id: Y, number: levelIndex + 1, title: S[Y].title, instruction },
    score: summarizeMouseScore(C), hits: C?.successes ?? 0, targetCount: 10,
    feedback: z.status === "running" ? feedback : "",
    result: E, elapsed: n(E?.elapsedActiveMs ?? z.elapsed),
    completedCount: completedBookLevels.length, totalLevels: F.length,
    onStart: () => W(), onPause: pauseBook, onResume: resumeBook,
    onSkip: () => K(false), onNext: () => K(true), onReset: resetBook,
    onFullscreen: () => void oe(), onSave: saveResult, onKeyDown: handleBookKey,
    children: board,
  });
}

return (0,P.jsx)(s, {
  status: z.status,
  configuration: (0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`label`,{children:[`Chế độ `,(0,P.jsxs)(`select`,{value:b,onChange:e=>{let t=e.target.value;x(t),t===`touch-practice`&&v!==`mouse-drag`&&y(`mouse-click`)},children:[(0,P.jsx)(`option`,{value:`mouse`,children:`Luyện chuột`}),(0,P.jsx)(`option`,{value:`touch-practice`,children:`Luyện chạm`})]})]}),` `,(0,P.jsxs)(`label`,{children:[`Bài `,(0,P.jsx)(`select`,{value:v,onChange:e=>y(e.target.value),children:F.filter(e=>b===`mouse`||e===`mouse-click`||e===`mouse-drag`).map(e=>(0,P.jsx)(`option`,{value:e,children:e===`mouse-click`&&b===`touch-practice`?`Chạm vòng tròn`:S[e].title},e))})]}),(0,P.jsx)(`p`,{children:b===`touch-practice`&&v===`mouse-click`?`Chạm một lần vào vòng tròn.`:S[v].instruction}),(0,P.jsx)(l,{path:`cong-cu/luyen-chuot/`,config:{lesson:v}})]}),
  onStart: () => W(), onPause: pauseBook, onResume: resumeBook, onReset: G,
  result: E&&(0,P.jsxs)(`section`,{"aria-label":`Kết quả luyện tập`,children:[(0,P.jsxs)(`h2`,{children:[`Đã hoàn thành `,E.stats.targetCount,` mục tiêu`]}),(0,P.jsxs)(`p`,{children:[E.stats.practiceMode===`mouse`?`Luyện chuột`:`Luyện chạm`,` · `,n(E.elapsedActiveMs)]}),
E.stats.attempts!==null&&(0,P.jsxs)(`p`,{children:[E.stats.attempts,` lần thử · `,E.stats.misses,` lần trượt · `,E.stats.accuracyPct?.toFixed(1),`% chính xác`]}),(0,P.jsx)(`button`,{onClick:()=>d(`luyen-chuot-`+E.attemptId+`.json`,E),children:`Tải kết quả JSON`}),` `,E.stats.practiceMode===`mouse`&&F.indexOf(v)<F.length-1&&(0,P.jsx)(`button`,{onClick:()=>K(false),children:`Bài tiếp theo`})]}),
  children: [
    C&&(0,P.jsxs)(`p`,{children:[S[Y].title,` · `,C.successes,`/12 mục tiêu · `,n(z.elapsed)]}),
    (0,P.jsxs)("div",{className:"mouse-board",children:[
      board,
      z.status==="paused"&&(0,P.jsx)("div",{className:"mouse-overlay",children:"Đã tạm dừng"}),
    ]}),
    (0,P.jsx)("p",{role:"status",children:feedback}),
  ],
});
}
export { I as default };
