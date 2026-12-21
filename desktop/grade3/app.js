import {art as img} from "./figures.js";
import {devices,remote,desktop,tree} from "./scenes.js";
import {lessons} from "./lessons.js?v=3";
import {pages, topics, lessonHeading, pageNumber, glossary} from "./book.js";
import {practice} from "./practice.js?v=3";
import {robot} from "./robot.js?v=3";
import {files} from "./files.js?v=3";

const page = document.querySelector("#page");
const back = document.querySelector("#back");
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
  back.href="/#tin-hoc-lop-3";
  back.lastElementChild.textContent="Thư mục";
  page.className="catalogue";
  function row(n) {
    const lesson = lessons[n];
    const label = `Bài ${n}. ${lesson?.title ?? "Bài trình chiếu của em"}`;
    const number = `<span class="number">${pages[n]}</span>`;
    if (!lesson) {
      return `<div class="entry offline"><span>${label} <small>PowerPoint</small></span>${number}</div>`;
    }
    const complete = lesson.tasks?.every((_, i) => done.has(key(n,i)));
    const tick = complete ? '<em aria-label="Đã hoàn thành" title="Đã hoàn thành">✓</em>' : "";
    return `<a class="entry" href="${esc(path(n))}" data-lesson="${n}"><span>${label}${tick}</span>${number}</a>`;
  }
  const sections = topics.map(({first, title}, index) => {
    const end = topics[index+1]?.first ?? lessons.length;
    const rows = Array.from({length:end-first}, (_,i) => row(first+i));
    return `<h2 class="entry topic"><span>Chủ đề ${index+1}. ${title}</span><span class="number">${pages[first]}</span></h2>${rows.join("")}`;
  });
  const head = '<div class="entry table-head"><span></span><span class="number">Trang</span></div>';
  page.innerHTML=`<h1>Mục lục</h1>
    <nav id="lessons" aria-label="Mục lục">
      <div class="column">${head}${sections.slice(0,3).join("")}</div>
      <div class="column">${head}${sections.slice(3).join("")}
        <a class="entry terms" href="#thuat-ngu"><span>Bảng giải thích thuật ngữ</span><span class="number">75</span></a>
      </div>
    </nav>
    ${pageNumber(4)}
    <footer>
      <a href="https://olm.vn/thu-vien-so/doc-sach/sach.4484767641.4484767641" target="_blank" rel="noopener">Sách giáo khoa Tin học 3</a>
      <a href="/third-party-notices.txt" target="_blank" rel="noopener">Minh hoạ và thư viện</a>
    </footer>`;
}
function render(){
  actions?.abort();
  actions=new AbortController();
  const match=location.hash.match(/^#bai-(\d+)(?:\/(\d+))?$/);
  const n=Number(match?.[1]), i=Number(match?.[2]||1)-1;
  const lesson=lessons[n];
  const task=lesson?.tasks?.[i];
  window.scrollTo(0,0);
  back.href="#muc-luc";
  back.lastElementChild.textContent="Mục lục";
  if(location.hash==="#thuat-ngu"){
    document.title="Bảng giải thích thuật ngữ · Tin học 3";
    page.className="glossary";
    page.innerHTML=glossary();
    return;
  }
  if(!task){
    document.title="Trò chơi Tin học 3 · Kết nối tri thức";
    if(lesson?.url) location.replace(lesson.url);
    else catalogue();
    return;
  }
  document.title=`Bài ${n} · ${lesson.title}`;
  page.className=`lesson ${task.kind}`;
  page.innerHTML=`${lessonHeading(n,lesson.title)}
    <nav class="tasks" aria-label="Bài tập">
    ${lesson.tasks.map((t,j)=>`<a href="${path(n,j)}" ${j===i?'aria-current="page"':""}>
      <b>${done.has(key(n,j))?"✓":j+1}</b>${t.label}</a>`).join("")}
    <span class="practice-title">${img("practice")}${task.kind==="files"?"Thực hành":"Luyện tập"}</span>
    <button id="again" title="Làm lại bài tập">↺ Làm lại</button>
    </nav><section id="activity"></section>
    <div class="feedback"><div role="status" id="note"></div><a id="next" hidden></a></div>
    ${pageNumber(task.page ?? pages[n])}`;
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
  const setup=({files,robot,devices,remote,desktop,tree})[task.kind] || practice;
  setup({n,i,root,img,esc,task,signal,notify,finish,render});
}
window.addEventListener("hashchange",render);
render();
