import {lessons} from "./lessons.js";
import {practice} from "./practice.js";
import {robot} from "./robot.js";
import {files} from "./files.js";

const page = document.querySelector("#page");
const title = document.querySelector("#title");
const back = document.querySelector("#back");
const img = (name, alt="") => `<img draggable="false" src="/desktop/grade3/art/${name}.svg" alt="${alt}">`;
const esc = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const path = (n,i=0) => lessons[n]?.url || `#bai-${n}${i?"/"+(i+1):""}`;
const key = (n,i) => `lop3:done:${n}:${i}`;
const done = new Set();
try {
  lessons.forEach((l,n)=>l?.tasks?.forEach((t,i)=>{
    if(localStorage.getItem(key(n,i))) done.add(key(n,i));
  }));
} catch {}
let actions;
function catalogue(){
  title.textContent="Tin học lớp 3";
  back.href="/#tin-hoc-lop-3";
  back.lastElementChild.textContent="Thư mục";
  page.className="catalogue";
  page.innerHTML=`<section class="cover">
    <div><span>KẾT NỐI TRI THỨC VỚI CUỘC SỐNG</span>
    <h1>Trò chơi Tin học 3</h1>
    <p>Chọn một bài để bắt đầu chơi.</p></div>
    <div class="scenery">${img("kite")}${img("cloud")}${img("cloud")}${img("robot")}${img("books")}</div>
    </section>
    <nav id="lessons" aria-label="Mục lục">
    ${lessons.map((l,n)=>{
      if(!l) return "";
      const complete=l.tasks?.every((_,i)=>done.has(key(n,i)));
      return `<a href="${esc(path(n))}" data-lesson="${n}" class="shade-${Math.floor((n-1)/4)}">
        <span class="art">${img(l.art)}</span>
        <span><small>Bài ${n} ${complete?'<em>✓ Đã xong</em>':""}</small><strong>${l.title}</strong></span>
      </a>`;
    }).join("")}</nav>
    <footer><a href="https://olm.vn/thu-vien-so/doc-sach/sach.4484767641.4484767641" target="_blank" rel="noopener">Sách giáo khoa Tin học 3 ↗</a><a href="/third-party-notices.txt" target="_blank" rel="noopener">Minh hoạ và thư viện ↗</a></footer>`;
}
function render(){
  actions?.abort();
  actions=new AbortController();
  const match=location.hash.match(/^#bai-(\d+)(?:\/(\d+))?$/);
  const n=Number(match?.[1]), i=Number(match?.[2]||1)-1;
  const lesson=lessons[n];
  const task=lesson?.tasks?.[i];
  window.scrollTo(0,0);
  if(!task){
    document.title="Trò chơi Tin học 3 · Kết nối tri thức";
    if(lesson?.url) location.replace(lesson.url);
    else catalogue();
    return;
  }
  document.title=title.textContent=`Bài ${n} · ${lesson.title}`;
  back.href="#muc-luc";
  back.lastElementChild.textContent="Mục lục";
  page.className=`lesson ${task.kind}`;
  page.innerHTML=`<nav class="tasks" aria-label="Bài tập">
    ${lesson.tasks.map((t,j)=>`<a href="${path(n,j)}" ${j===i?'aria-current="page"':""}>
      <b>${done.has(key(n,j))?"✓":j+1}</b>${t.label}</a>`).join("")}
    <button id="again" title="Làm lại bài tập">↺ Làm lại</button>
    </nav><section id="activity"></section>
    <div class="feedback"><div role="status" id="note"></div><a id="next" hidden></a></div>`;
  const root=page.querySelector("#activity");
  const note=page.querySelector("#note");
  const next=page.querySelector("#next");
  const signal=actions.signal;
  const notify=(text,type="")=>{
    note.textContent=text;
    note.className=type;
  };
  const finish=(text="Chính xác! Em đã hoàn thành bài tập.")=>{
    if(signal.aborted)return;
    done.add(key(n,i));
    try { localStorage.setItem(key(n,i),"1"); } catch {}
    page.querySelector(".tasks [aria-current] b").textContent="✓";
    notify(text,"yes");
    next.hidden=false;
    next.href=lesson.tasks[i+1]?path(n,i+1):"#muc-luc";
    next.textContent=lesson.tasks[i+1]?"Bài tập tiếp →":"Về mục lục →";
  };
  page.querySelector("#again").onclick=render;
  const setup=({files,robot})[task.kind] || practice;
  setup({root,img,esc,task,signal,notify,finish,render});
}
window.addEventListener("hashchange",render);
render();
