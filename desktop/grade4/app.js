import {lessons} from "./tasks.js";
import {practice} from "../grade3/practice.js?v=3";
import {art} from "../grade3/figures.js";
import {pageNumber,topics} from "../grade3/book.js";
import {fingers,links,search,files} from "./labs.js";
import {typing} from "./typing.js";
import {media} from "./media.js";
import {studio} from "./studio.js";

const page=document.querySelector("#page"),back=document.querySelector("#back");
const path=(id,i=0)=>"#bai-"+id.toLowerCase()+(i?"/"+(i+1):"");
const mark=(id,i)=>"lop4:done:"+path(id,i);
function complete(id,i){
  try {return localStorage.getItem(mark(id,i))==="1"} catch {return false}
}
const printer='<svg class="drawing" viewBox="0 0 64 64"><path fill="#6aaee6" d="M12 1h40v25H12z"/><rect x="1" y="16" width="62" height="34" rx="6" fill="#364966"/><path fill="#d9edff" d="M12 35h40v28H12z"/><path stroke="#4b8ed7" stroke-width="3" d="M17 43h30m-30 7h22"/><circle cx="53" cy="24" r="3" fill="#7eea9f"/></svg>';
const video='<svg class="drawing" viewBox="0 0 64 64"><rect y="8" width="64" height="48" rx="8" fill="#f44b78"/><path d="M24 18L46 32 24 46Z" fill="white"/></svg>';
const img=k=>k==="printer"?printer:k==="video"?video:art(k);
function catalogue(){
  document.title="Trò chơi Tin học 4 · Kết nối tri thức";
  page.className="catalogue";
  back.href="/#tin-hoc-lop-4";
  back.lastElementChild.textContent="Thư mục";
  const section=(topic,start,end)=>{
    const rows=lessons.slice(start,end);
    return '<h2 class="entry topic"><span>Chủ đề '+topic+'. '+topics[topic-1].title+'</span><span class="number">'+rows[0].page+'</span></h2>'+
    rows.map(l=>`<a class="entry" data-lesson="${l.id}" href="${path(l.id)}"><span>Bài ${l.id}. ${l.title}${l.tasks.every((_,i)=>complete(l.id,i))?'<em aria-label="Đã hoàn thành">✓</em>':""}</span><span class="number">${l.page}</span></a>`).join("");
  };
  const col=content=>'<div class="column"><div class="entry table-head"><span></span><span class="number">Trang</span></div>'+content+'</div>';
  page.innerHTML=`<h1>Mục lục</h1><nav id="lessons" aria-label="Trò chơi lớp 4">
    ${col(section(1,0,2)+section(2,2,3)+section(3,3,5)+section(4,5,6))}
    ${col(section(5,6,8)+section(6,8,12))}</nav>
    <p class="book-note">Tin học 4 · Các bài thực hành và trò chơi nhỏ</p>`;
}
let controller;
function render(){
  controller?.abort();
  controller=new AbortController();
  window.scrollTo(0,0);
  const [,id,num]=location.hash.match(/^#bai-(\d+[ab]?)(?:\/(\d+))?$/i)||[];
  const l=lessons.find(x=>x.id===id?.toUpperCase()),i=Number(num||1)-1,task=l?.tasks[i];
  if(!task)return catalogue();
  const full=["studio","media","typing","files"].includes(task.kind);
  back.href="#muc-luc";
  back.lastElementChild.textContent="Mục lục";
  document.title="Bài "+l.id+" · "+l.title;
  page.className="lesson "+(full?"wide ":"")+task.kind;
  const nextLesson=task.kind==="studio"&&Number(l.id)<16?String(Number(l.id)+1):null;
  const next=l.tasks[i+1]?path(l.id,i+1):nextLesson?path(nextLesson):"#muc-luc";
  page.innerHTML=`<header class="lesson-heading"><div class="lesson-name"><div class="badge"><span>Bài</span>${l.id}</div><h1>${l.title}</h1></div>
    ${full?"":'<p class="goals">'+(task.prompt||"Hoàn thành các thử thách để ôn lại kiến thức trong bài.")+"</p>"}</header>
    <nav class="tasks"><span class="practice-title">${art("practice")}${full?"Thực hành":"Luyện tập"}</span>
    ${l.tasks.map((t,j)=>`<a href="${path(l.id,j)}" ${j===i?'aria-current="page"':""}><b>${complete(l.id,j)?"✓":j+1}</b>${t.label}</a>`).join("")}
    <button id="again">↻ Làm lại</button></nav>
    <section id="activity"></section><div class="feedback"><div id="note" role="status"></div><a id="next" href="${next}" hidden>${l.tasks[i+1]?"Bài tập tiếp →":nextLesson?"Bài "+nextLesson+" →":"Về mục lục →"}</a></div>${pageNumber(task.page)}`;
  const $=s=>page.querySelector(s);
  const signal=controller.signal,root=$("#activity");
  $("#again").onclick=render;
  function notify(message=task.prompt,type=""){
    if(signal.aborted)return;
    $("#note").textContent=message;
    $("#note").className=type;
  }
  function finish(message="Chính xác! Em đã hoàn thành bài tập."){
    if(signal.aborted)return;
    try {localStorage.setItem(mark(l.id,i),"1")}catch{}
    $(".tasks [aria-current] b").textContent="✓";
    $("#next").hidden=false;
    notify(message,"yes");
  }
  notify();
  const setup=({studio,typing,links,media,files,search,fingers})[task.kind]||practice;
  setup({root,task,i,img,notify,finish,signal});
}
window.addEventListener("hashchange",render);
render();
