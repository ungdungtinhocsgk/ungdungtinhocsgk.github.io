import { MouseBookDropEffect, MouseBookDrag, MouseBookView } from "../desktop/mouse-book-view.js?v=6";
import { bindMouseBookDrag, drawMouseBookDrag } from "../desktop/mouse-book-drag.js?v=2";
import { scoreMouseStage, summarizeMouseScore } from "../desktop/mouse-score.js";
import{t as e}from"./react.C1eXT9gT.js";import{D as t,i as n,t as r}from"./jsx-runtime.CNoT-NCB.js";import{i,r as a,t as o}from"./rng.B6OwoS1n.js";import{n as c}from"./tools.BycMwjAN.js";import{t as u}from"./coordinates.BV973Npn.js";import{t as f}from"./useSessionClock.B73AN6hS.js";var p=e(),m=[64,56,48,40,36,32,28,24,20,16],h=480,g=e=>({x:e.x+e.width/2,y:e.y+e.height/2}),_=e=>({x:e.x/640,y:e.y/h}),v=(e,t)=>t.x>=e.x&&t.x<=e.x+e.width&&t.y>=e.y&&t.y<=e.y+e.height,y=[[40,70,320,220],[70,330,300,80],[550,70,100,220]].map(([e,t,n,r])=>{let i={x:e,y:t,width:32,height:40},a={x:n+8,y:r+40,width:184,height:112};return{sourceRect:i,dropRect:a,source:_(g(i)),center:_(g(a)),diameter:0}});function b(e,t){return e.x+e.width+8<=t.x||t.x+t.width+8<=e.x||e.y+e.height+8<=t.y||t.y+t.height+8<=e.y}function x(e){let t=i(e.seed),n=t=>e.lessonId+`-`+(t+1);if(e.lessonId===`mouse-drag`){let r=[];for(;r.length<e.targetCount;){let e=a(y,t);r.at(-1)===e[0]&&([e[0],e[1]]=[e[1],e[0]]),r.push(...e)}return r.slice(0,e.targetCount).map((e,t)=>({...e,id:n(t)}))}let r;return m.map((e,i)=>{let a=616-e,o=420-e,s=(t,n)=>({x:t,y:n,width:e,height:e}),c;for(let e=0;e<20;e++){let e=s(24+t()*(a-24),48+t()*(o-48));if(!r||b(r,e)){c=e;break}}if(!c&&r){let e=g(r);c=[s(24,48),s(a,48),s(24,o),s(a,o)].filter(e=>b(r,e)).sort((t,n)=>Math.hypot(g(n).x-e.x,g(n).y-e.y)-Math.hypot(g(t).x-e.x,g(t).y-e.y))[0]}if(!c)throw Error(`Không có vị trí hợp lệ cho mục tiêu kế tiếp.`);return r=c,{id:n(i),center:_(g(c)),diameter:e,targetRect:c}})}var S = {
  "mouse-move": {title: "Di chuyển chuột"},
  "mouse-click": {title: "Nháy chuột"},
  "mouse-double": {title: "Nháy đúp chuột"},
  "mouse-right": {title: "Nháy nút phải"},
  "mouse-drag": {title: "Kéo thả"}
};
function ee(lessonId, seed) {
  return {lessonId, seed, inputMode:"mouse", targetCount:10,
    moveDwellMs:0, transitionLockMs:0};
}
function T(point) { return {x:point.x*640, y:point.y*480}; }
function O(point,target) { return !!target.targetRect && v(target.targetRect,point); }
function te(e,t,n=x(t)){return{runId:e,config:t,targets:n,status:`running`,targetIndex:0,successes:0,attempts:0,misses:0,
  bookScore: { total: 0, activeTimeMs: 0, misses: 0 },
  hoverStartedAtMs:null,transitionUntilMs:0,press:null,drag:null,lastFeedback:`none`}}function A(e,t){let n=e.successes+1;return{...e,successes:n,targetIndex:e.targetIndex+1,
  ...(e.bookScore ? { bookScore: scoreMouseStage(e.bookScore, t, e.misses) } : {}),
  hoverStartedAtMs:null,lastFeedback:`success`,status:n===e.config.targetCount?`completed`:`running`,transitionUntilMs:t+e.config.transitionLockMs}}function ne(e,t){if(e.runId!==t.runId)return e;if(t.type===`RESUME`)return e.status===`paused`?{...e,status:`running`}:e;if(e.status!==`running`)return e;if(t.type===`PAUSE`)return{...e,status:`paused`,hoverStartedAtMs:null,press:null,drag:null};if(t.type===`HOVER_LEAVE`)return e.hoverStartedAtMs===null?e:{...e,hoverStartedAtMs:null};if(t.nowMs<e.transitionUntilMs)return e;if(t.type===`TRY_ACTION`){if(e.config.lessonId===`mouse-move`||e.targets[e.targetIndex]?.id!==t.targetId)return e;let n={...e,attempts:e.attempts+1};return t.hit?A(n,t.nowMs):{...n,misses:e.misses+1,lastFeedback:`miss`}}return e.config.lessonId===`mouse-move`?t.type===`HOVER_ENTER`&&e.config.moveDwellMs===0?A(e,t.nowMs):t.type===`HOVER_ENTER`&&e.hoverStartedAtMs===null?{...e,hoverStartedAtMs:t.nowMs}:t.type===`TICK`&&e.hoverStartedAtMs!==null&&t.nowMs-e.hoverStartedAtMs>=e.config.moveDwellMs?A(e,t.nowMs):e:e}function re(e){let t=e.config.lessonId===`mouse-move`;return{practiceMode:e.config.inputMode,completedTargets:e.successes,targetCount:e.config.targetCount,...(summarizeMouseScore(e) ?? {}),attempts:t?null:e.attempts,misses:t?null:e.misses,accuracyPct:t||e.attempts===0?null:100*e.successes/e.attempts}}function j(e,t,n){if(!e.source)return null;let r=T(e.source);return{targetId:e.id,pointerId:t,objectCenter:e.source,grabOffset:{x:n.x-r.x,y:n.y-r.y}}}function M(e,t,n=640){return{...e,objectCenter:{x:(t.x-e.grabOffset.x)/n,y:(t.y-e.grabOffset.y)/480}}}function containsBookFile(icon, point) {
  const caption = { x: icon.x - 17, y: icon.y + icon.height, width: icon.width + 34, height: 20 };
  return v(icon, point) || v(caption, point);
}
function insideBookDropArea(rect, pointer, tolerance = 0) {
  return pointer.x >= rect.x - tolerance && pointer.x <= rect.x + rect.width + tolerance
    && pointer.y >= rect.y - tolerance && pointer.y <= rect.y + rect.height + tolerance;
}
function ie({read:e,dispatch:t,showDrag:n,info:r}){let i=null,a=null,o=null,previousDoublePress=null;function s(e,n){t({type:n,runId:e.state.runId,nowMs:e.nowMs})}function c(t){(t===void 0||i?.pointerId===t)&&(i=null),(t===void 0||a?.pointerId===t)&&(a=null),(t===void 0||previousDoublePress?.pointerId===t)&&(previousDoublePress=null),o&&(t===void 0||o.pointerId===t)&&(o=null,n(null));let r=e();r&&s(r,`HOVER_LEAVE`)}function l(e,n,r){t({type:`TRY_ACTION`,runId:e.state.runId,nowMs:e.nowMs,targetId:n,hit:r})}return{down(t){let l=e();if(!l||!t.isPrimary)return!1;let{state:u,nowMs:d}=l,f=u.targets[u.targetIndex];if(!f)return!1;let{lessonId:p}=u.config,h=t.pointerType===`mouse`;let g=t.pointerType;
if (!h && g !== "touch" && g !== "pen") return false;
if (!h && p !== "mouse-click" && p !== "mouse-drag") {
  c();
  r("Mức này cần chuột. Em có thể chạm ở mức 2 và kéo thả ở mức 5.");
  return false;
}
if (!h) u.config = {...u.config, inputMode:"touch-practice"};
if(p===`mouse-move`)return s(l,`HOVER_LEAVE`),!1;if(d<u.transitionUntilMs)return!1;if(p===`mouse-right`&&t.button!==2)return r(`Hãy dùng nút phải.`),!1;if(t.button!==(p===`mouse-right`?2:0))return!1;if(p===`mouse-double`&&h)return a={
  runId: u.runId, pointerId: t.pointerId, targetId: f.id,
  startedInside: O(t.point, f), endedInside: false,
},!1;if(p===`mouse-drag`){if(!f.source||!containsBookFile(f.sourceRect,t.point))return!1;let e=j(f,t.pointerId,t.point);return e?(o={...e,runId:u.runId},n(o,t.point),!0):!1}return i={runId:u.runId,pointerId:t.pointerId,pointerType:g,button:t.button,targetId:f.id,startPoint:{x:t.point.x/(640),y:t.point.y/480}},!1},move(t){let r=e();if(!r||!t.isPrimary)return;let{state:i}=r,a=i.targets[i.targetIndex];a&&(i.config.lessonId===`mouse-move`&&s(r,t.pointerType===`mouse`&&t.buttons===0&&O(t.point,a)?`HOVER_ENTER`:`HOVER_LEAVE`),o&&o.runId===i.runId&&o.pointerId===t.pointerId&&(o={...M(o,t.point),runId:i.runId},n(o,t.point)))},up(t){let r=e();if(!r||!t.isPrimary)return!1;let{state:s}=r,c=s.targets[s.targetIndex];if(!c)return!1;if(a&&a.runId===s.runId&&a.pointerId===t.pointerId&&t.button===0&&(a.endedInside=a.targetId===c.id&&O(t.point,c)),o&&o.runId===s.runId&&o.pointerId===t.pointerId&&t.button===0){let e=o;return o=null,l(r,e.targetId,insideBookDropArea(c.dropRect,t.point,t.dropTolerance)),n(null),!0}if(s.config.lessonId===`mouse-right`&&i?.runId===s.runId&&i.pointerId===t.pointerId&&t.button===2){let e=i;i=null;let n={x:e.startPoint.x*(640),y:e.startPoint.y*480};l(r,e.targetId,O(n,c)&&O(t.point,c))}return!1},click(clickCount, point) {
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
  const start = T(press.startPoint);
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

function I({onResult:e}){let[r]=(0,p.useState)(()=>t("mouse",new URLSearchParams("profile=mouse-vn-primary&book=mouse-basic-1_8-ctst3"))),[a,m]=(0,p.useState)(!1),[h,g]=(0,p.useState)(!1),[v,y]=(0,p.useState)(()=>{let e=c(new URLSearchParams(location.search),`lesson`);return F.find(t=>t===e)??`mouse-move`}),[C,w]=(0,p.useState)(),[E,D]=(0,p.useState)(),[A,j]=(0,p.useState)(``),M=(0,p.useRef)(null),N=(0,p.useRef)(null),I=(0,p.useRef)(null),L=(0,p.useRef)(null),R=(0,p.useRef)(e);
// Pointer handlers are bound once, so read the current session through a ref.
const sessionScores = p.useRef({});
const levelScores = sessionScores.current;
const [recentTotals, setRecentTotals] = (0,p.useState)([]);
const [dropEffect, setDropEffect] = (0,p.useState)(null);
(0,p.useEffect)(() => {
  if (document.activeElement === document.body) N.current?.focus({ preventScroll: true });
}, []);
(0,p.useEffect)(()=>{R.current=e},[e]),(0,p.useEffect)(()=>{let e=()=>g(document.fullscreenElement===M.current);return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]);let z=f((e,t)=>B({type:`TICK`,runId:t,nowMs:e}));function B(e){let t=L.current,n=z.current.current;if(!t||!n||n.id!==e.runId||e.type!==`PAUSE`&&n.clock.status()!==`running`)return;let i=ne(t,e);if(t===i||(L.current=i,w(i),(e.type===`TRY_ACTION`||i.successes!==t.successes)&&j(``),i.status!==`completed`))return;z.update(n.id,`complete`);let a={toolId:`mouse`,schemaVersion:1,contentVersion:1,startedAt:n.startedAt,endedAt:new Date().toISOString(),attemptId:n.id,elapsedActiveMs:n.clock.nowActiveMs(),lessonId:i.config.lessonId,seed:i.config.seed,...r?{bookProfileId:r.bookProfileId,uiProfileId:r.uiProfileId,referenceId:r.referenceId}:{},inputMode:i.config.inputMode===`mouse`?`mouse`:`touch`,outcome:`completed`,stats:re(i)};
  const scores = {...sessionScores.current, [i.config.lessonId]: i.bookScore.total};
  sessionScores.current = scores;
  if (i.config.lessonId === F.at(-1) && F.every(id => id in scores)) {
    const total = Object.values(scores).reduce((sum, value) => sum + value, 0);
    setRecentTotals(previous => [...previous, total].slice(-3));
  }
D(a),R.current(a)}let[V]=(0,p.useState)(()=>ie({read:()=>{let e=L.current,t=z.current.current;return!e||t?.clock.status()!==`running`?null:{state:e,nowMs:t.clock.nowActiveMs()}},dispatch:B,showDrag: (drag, pointer) => {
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
  const run = te(attempt.id, ee(lesson, o()));
  L.current = run;
  w(run);
  D(undefined);
  j("");
  setDropEffect(null);
  N.current?.focus({ preventScroll: true });
}function G(){U(),z.reset(),L.current=null,w(void 0),D(void 0),j(``),setDropEffect(null)}async function oe(){if(document.fullscreenElement===M.current)await document.exitFullscreen();else if(a)m(!1);else try{if(!M.current?.requestFullscreen)throw Error();await M.current.requestFullscreen(),N.current?.focus()}catch{m(!0),N.current?.focus()}}function K(e){let t=F[F.indexOf(v)+1];t&&(G(),y(t),e?W(t):N.current?.focus({preventScroll:!0}))}function resetBook() {
  G();
  y(F[0]);
  sessionScores.current = {};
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
  if (key === "f2") {
    event.preventDefault();
    resetBook();
  } else if (key === "q") {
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

function q(e, board = e.currentTarget){let t=u(board,e.clientX,e.clientY);if(t)return{point:t,pointerId:e.pointerId,pointerType:e.pointerType,button:e.button,buttons:e.buttons,isPrimary:e.isPrimary}}function J(e,t){let n=u(e.currentTarget,e.clientX,e.clientY);n&&(t?V.dblclick(e.button,n):V.click(e.detail,n))}let Y=C?.config.lessonId??v,X=C?.targets[C.targetIndex],Q=X?.source&&T(X.source);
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
  if (target?.dropRect) {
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
  if (target?.dropRect && L.current.successes > run.successes) {
    setDropEffect({ ...g(target.dropRect), id: target.id });
  }
}
const isBookDrag = Y === "mouse-drag";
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
const board = (0,P.jsxs)(`svg`,{id:"mouse-book-board",ref:N,tabIndex:0,"data-dragging":"false","aria-label":`Vùng luyện thao tác`,viewBox:"0 0 640 480",className:Y===`mouse-drag`&&z.status===`running`?`mouse-drag`:``,onPointerDown:isBookDrag?undefined:captureDrag,
onPointerMove:isBookDrag?undefined:e=>{let t=q(e);t&&V.move(t)},
onPointerUp:isBookDrag?undefined:e=>releaseDrag(e),
onPointerLeave:isBookDrag?undefined:V.leave,
onPointerCancel:isBookDrag?undefined:e=>{V.cancel(e.pointerId),I.current===e.pointerId&&H()},
onLostPointerCapture:isBookDrag?undefined:e=>{I.current===e.pointerId&&(I.current=null,V.cancel(e.pointerId))},onClick:e=>{z.status===`idle`&&e.detail===1?W():z.status===`completed`&&e.detail===1?K(!0):J(e,!1)},onDoubleClick:e=>J(e,!0),onContextMenu:e=>{Y===`mouse-right`&&z.status===`running`&&e.preventDefault()},onDragStart:e=>e.preventDefault(),children:[C&&C.lastFeedback===`success`&&z.status===`running`&&(0,P.jsx)(`text`,{className:`mouse-success`,x:`36`,y:`52`,pointerEvents:`none`,"aria-hidden":`true`,children:`✓`},C.successes),X&&z.status===`running`&&(0,P.jsxs)(`g`,{pointerEvents:`none`,children:[X.targetRect&&(0,P.jsx)(`rect`,{"data-target":X.id,...X.targetRect,className:`mouse-target`}),isBookDrag && Q && (0,P.jsx)(MouseBookDrag, { target: X, position: Q }, X.id)]}),
  dropEffect && z.status === "running" && (0,P.jsx)(MouseBookDropEffect, dropEffect, dropEffect.id),
]});

  return (0,P.jsx)(MouseBookView, {
    frameRef: M, expanded: a, fullscreen: h, status: z.status,
    lesson: { id: Y, number: levelIndex + 1, title: S[Y].title, instruction },
    score: summarizeMouseScore(C), hits: C?.successes ?? 0, targetCount: 10,
    feedback: z.status === "running" ? feedback : "",
    result: E, elapsed: n(E?.elapsedActiveMs ?? z.elapsed),
    completedCount: Object.keys(levelScores).length, totalLevels: F.length,
    total: Object.values(levelScores).reduce((sum, points) => sum + points, 0), recentTotals,
    onStart: () => W(), onPause: pauseBook, onResume: resumeBook,
    onSkip: () => K(false), onNext: () => K(true), onReset: resetBook,
    onFullscreen: () => void oe(), onKeyDown: handleBookKey,
    children: board,
  });
}
export { I as default };
