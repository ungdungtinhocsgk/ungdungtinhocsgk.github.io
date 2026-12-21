import {groups,blocks,bases,example,examples} from "./programs.js";
import {actors,scenery,sprite} from "./stage-art.js";
import {run,scene} from "./engine.js";

const empty=()=>({scene:"white",cast:[{type:"cat",script:[]}]});
const key=name=>"lop4:program:"+name;
function validate(p){
  if(typeof p.scene!=="string"||!Object.hasOwn(scenery,p.scene)||!Array.isArray(p.cast)||p.cast.length>6)throw Error();
  return {scene:p.scene,cast:p.cast.map(a=>{
    if(typeof a.type!=="string"||!Object.hasOwn(actors,a.type)||!Array.isArray(a.script)||a.script.length>50)throw Error();
    return {type:a.type,script:a.script.map(([op,n])=>{
      if(typeof op!=="string"||!Object.hasOwn(blocks,op))throw Error();
      if(!blocks[op][2])return [op];
      if(!Number.isFinite(n))throw Error();
      return [op,limit(op,n)];
    })};
  })};
}
function limit(op,n){
  return Math.min(["glide","wait"].includes(op)?10:360,Math.max(0,n));
}
function saved(name){
  try {const json=localStorage.getItem(key(name));if(json)return validate(JSON.parse(json))}catch{}
}
function block([op,n],index){
  const [group,label]=blocks[op];
  const field=index===undefined?'<b>'+n+'</b>':`<input aria-label="Giá trị lệnh ${index+1}" type="number" min="0" max="360" value="${n}" step="1">`;
  return `<span class="brick g${group}" data-op="${op}">${label.replace("#",field)}</span>`;
}
function program(list){
  return list.map((b,i)=>`<div class="line" data-index="${i}">${block(b,i)}<button data-remove="${i}" title="Bỏ lệnh ${i+1}">×</button></div>`).join("");
}
export function studio({root,task,signal,notify,finish}){
  const mode=task.mode,base=bases[mode],preload=["Robot","Trochoi"].includes(mode);
  let project=preload?example(mode):base?saved(base)||example(base):empty();
  let current=0,group=3,runner,audio,drag,skipClick;
  const $=s=>root.querySelector(s);
  const script=()=>project.cast[current]?.script;
  root.innerHTML=`<div class="editor"><div class="toolbar">
    <button data-file>Tập tin ▾</button><b>${mode}</b><button data-save>Lưu</button><button data-sample>Mẫu</button>
    <button data-help>Hướng dẫn</button><a href="/#tin-hoc-lop-4" aria-label="Đóng">×</a></div>
    <div class="coding"><div class="categories">${groups.map((g,i)=>`<button data-group="${i}"><i class="g${i}"></i>${g}</button>`).join("")}</div>
    <div class="palette"></div><div class="workspace4"><div class="stack"></div></div>
    <div class="stage-side"><div class="runbar"><button data-run title="Chạy chương trình" aria-label="Chạy chương trình">⚑</button><button data-stop title="Dừng chương trình" aria-label="Dừng chương trình">⬣</button><button data-expand title="Toàn màn hình">⛶</button></div>
    <div class="stage"></div>
    <div class="cast"></div>
    <div class="addbar"><button data-add>＋ Nhân vật</button><button data-scene>Phông nền</button></div></div></div></div>
    <dialog></dialog>`;
  const stage=$(".stage"),stack=$(".stack"),workspace=$(".workspace4"),dlg=$("dialog");
  function stop(){
    runner?.abort();runner=null;
    stage.querySelector(".flying svg")?.getAnimations().forEach(a=>a.pause());
    root.querySelectorAll(".running").forEach(b=>b.classList.remove("running"));
    $("[data-stop]").disabled=true;
  }
  function start(){
    stop();runner=new AbortController();
    $("[data-stop]").disabled=false;
    if(window.AudioContext){audio??=new AudioContext();audio.resume()}
    notify("Đang chạy · Nháy nút đỏ để dừng.");
    run({stage,project,mode,signal:runner.signal,audio,notify,finish,stop,
      highlight(i,j){
        if(current!==i)return;
        stack.querySelector(".running")?.classList.remove("running");
        const row=stack.children[j];
        row?.classList.add("running");
        if(row&&(row.offsetTop+row.offsetHeight>workspace.scrollTop+workspace.clientHeight||row.offsetTop<workspace.scrollTop))workspace.scrollTop=row.offsetTop-64;
      }
    });
  }
  function drawStack(){
    stack.innerHTML=program(script()||[])||'<p class="empty">'+(script()?"Kéo lệnh vào đây hoặc nháy vào lệnh bên trái.":"Thêm nhân vật để bắt đầu.")+'</p>';
  }
  function palette(){
    root.querySelectorAll("[data-group]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.group===group));
    $(".palette").innerHTML="<strong>"+groups[group]+"</strong>"+Object.entries(blocks)
      .filter(([op,[g]])=>g===group&&(op!=="chase"||mode==="Trochoi"))
      .map(([op,[,,value]])=>`<button data-new="${op}">${block([op,value])}</button>`).join("");
  }
  function draw(){
    stop();palette();drawStack();scene(stage,project,mode);
    $(".cast").innerHTML=project.cast.map(({type},i)=>`<div><button data-actor="${i}" aria-pressed="${current===i}">${sprite(type)}${actors[type]}</button><button title="Xóa nhân vật" data-delete="${i}">×</button></div>`).join("");
    $("[data-add]").disabled=project.cast.length>=6;
  }
  function update(p){
    project=p;current=0;group=3;draw();notify();
  }
  function popup(title,body){
    stop();
    dlg.innerHTML=`<button class="dismiss" aria-label="Đóng hộp thoại">×</button><h2>${title}</h2>${body}`;
    dlg.querySelector(".dismiss").onclick=()=>dlg.close();
    dlg.showModal();
  }
  function choose(costumes){
    const lib=costumes?actors:scenery;
    popup(costumes?"Chọn nhân vật":"Chọn phông nền",'<div class="library">'+Object.entries(lib).map(([k,v])=>`<button data-choice="${k}">${costumes?sprite(k):""}${v}</button>`).join("")+'</div>');
    for(const b of dlg.querySelectorAll("[data-choice]"))b.onclick=()=>{
      const k=b.dataset.choice;
      if(costumes){
        current=project.cast.length;
        project.cast.push({type:k,script:[]});
        group=3;
      }else project.scene=k;
      dlg.close();draw();
    };
  }
  function add(op,index=script()?.length){
    const list=script();
    if(!list)return notify("Em hãy thêm nhân vật trước.","no");
    if(list.length>=50)return notify("Chương trình đã có 50 lệnh.");
    const value=blocks[op][2];
    stop();list.splice(index,0,value?[op,value]:[op]);drawStack();
    if(index===list.length-1)workspace.scrollTop=workspace.scrollHeight;
  }
  function files(){
    popup("Tập tin",`<h3>Mở chương trình mẫu</h3>${Object.keys(examples).map(k=>`<button data-open="${k}">${k}</button>`).join("")}
      <h3>Mở bản em đã lưu trên máy này</h3><div class="local"></div>
      <button data-download>Lưu về máy tính</button><label class="upload">Mở từ máy tính<input type="file" accept=".json"></label><p>Định dạng bài tập .json</p>`);
    for(const b of dlg.querySelectorAll("[data-open]"))b.onclick=()=>{dlg.close();update(example(b.dataset.open))};
    for(const name of Object.keys(examples)){
      const p=saved(name);
      if(!p)continue;
      const b=document.createElement("button");b.textContent=name;
      b.onclick=()=>{dlg.close();update(p)};
      $(".local").append(b);
    }
    if(!$(".local").children.length)$(".local").textContent="Chưa có bản lưu.";
    $("[data-download]").onclick=()=>{
      const a=document.createElement("a");
      a.href=URL.createObjectURL(new Blob([JSON.stringify(project)],{type:"application/json"}));
      a.download=mode+".json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
    };
    $(".upload input").onchange=async e=>{
      const file=e.target.files[0];
      if(!file)return;
      try{
        if(file.size>60000)throw Error();
        const p=validate(JSON.parse(await file.text()));
        if(signal.aborted)return;
        dlg.close();update(p);
      }catch{dlg.querySelector("p").textContent="Chọn tệp .json đã lưu từ bài tập này."}
    };
  }
  function sample(){
    const model=example(mode);
    popup(task.label,`<p>${task.prompt}</p><p>Phông nền · ${scenery[model.scene]}</p><div class="model">${model.cast.map(a=>`<div><strong>${actors[a.type]}</strong>${a.script.map(b=>'<div>'+block(b)+'</div>').join("")}</div>`).join("")}</div>
      <button class="primary" data-load>Thử chương trình mẫu</button>`);
    $("[data-load]").onclick=()=>{dlg.close();update(model)};
  }
  root.onclick=e=>{
    if(e.target.closest("dialog,input")||skipClick)return;
    const b=e.target.closest("button");
    if(!b){
      if(e.target.closest(".stack .brick"))start();
      return;
    }
    const d=b.dataset;
    if(d.group!==undefined){group=+d.group;palette()}
    if(d.new)add(d.new);
    if(d.remove!==undefined){stop();script().splice(+d.remove,1);drawStack()}
    if(d.actor!==undefined){current=+d.actor;drawStack()}
    if(d.delete!==undefined){project.cast.splice(+d.delete,1);current=0;draw()}
    if("add" in d)choose(true);
    if("scene" in d)choose(false);
    if("file" in d)files();
    if("sample" in d)sample();
    if("help" in d)popup("Hướng dẫn",`<p>${task.prompt}</p><ol><li>Chọn nhân vật và phông nền.</li><li>Chọn nhóm Sự kiện, kéo khối cờ xanh vào vùng chấm.</li><li>Chọn nhóm khác để thêm lệnh. Nháy vào số để sửa. Kéo lệnh để đổi vị trí.</li><li>Nháy cờ xanh để chạy. Chọn Lưu để giữ bài trên máy này.</li></ol>`);
    if("save" in d){
      try{localStorage.setItem(key(mode),JSON.stringify(project));notify("Đã lưu "+mode+" trên trình duyệt này. Mở lại từ Tập tin.","yes")}
      catch{notify("Chọn Tập tin rồi Lưu về máy tính để giữ bài.","no")}
    }
    if("run" in d)start();
    if("stop" in d){stop();notify("Đã dừng. Nháy cờ xanh để chạy lại.")}
    if("expand" in d)$(".stage-side").classList.toggle("theater");
  };
  stack.oninput=e=>{
    const index=+e.target.closest("[data-index]").dataset.index;
    const b=script()[index];stop();b[1]=limit(b[0],Number(e.target.value));
  };
  stack.onchange=e=>{
    const idx=+e.target.closest("[data-index]").dataset.index;e.target.value=script()[idx][1];
  };
  function cancel(){
    drag?.ghost?.remove();drag=null;stack.querySelector(".before")?.classList.remove("before");workspace.classList.remove("over");
  }
  root.onpointerdown=e=>{
    const el=e.target.closest(".brick");
    if(!el||dlg.open||e.target.closest("input")||!e.isPrimary||e.button!==0)return;
    const b=el.closest("[data-new]")||el;
    b.setPointerCapture(e.pointerId);
    drag={el,id:e.pointerId,x:e.clientX,y:e.clientY,box:el.getBoundingClientRect(),from:el.closest(".line")?.dataset.index};
  };
  root.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return;
    const {box,x,y,el}=drag;
    if(!drag.ghost){
      if(Math.hypot(e.clientX-x,e.clientY-y)<5)return;
      const ghost=el.cloneNode(true);
      ghost.classList.add("copy4");
      ghost.style.width=box.width+"px";
      document.body.append(ghost);drag.ghost=ghost;
    }
    drag.ghost.style.transform=`translate3d(${box.left+e.clientX-x}px,${box.top+e.clientY-y}px,0)`;
    const r=workspace.getBoundingClientRect();
    drag.inside=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
    workspace.classList.toggle("over",drag.inside);
    if(drag.inside){
      if(e.clientY<r.top+30)workspace.scrollTop-=20;
      if(e.clientY>r.bottom-30)workspace.scrollTop+=20;
      const before=Array.from(stack.querySelectorAll(".line")).find(b=>e.clientY<b.getBoundingClientRect().top+b.offsetHeight/2);
      stack.querySelector(".before")?.classList.remove("before");before?.classList.add("before");
      drag.at=before?+before.dataset.index:script()?.length;
    }
  };
  root.onpointerup=e=>{
    if(drag?.id!==e.pointerId)return;
    const {ghost,el,inside,at,from}=drag;cancel();
    if(!ghost)return;
    skipClick=true;setTimeout(()=>skipClick=false,0);
    if(!inside)return;
    if(from===undefined)add(el.dataset.op,at);
    else{
      stop();const list=script();const [b]=list.splice(+from,1);
      list.splice(at-(+from<at?1:0),0,b);drawStack();
    }
  };
  root.onpointercancel=root.onlostpointercapture=cancel;
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape")$(".stage-side").classList.remove("theater");
  },{signal});
  signal.addEventListener("abort",()=>{stop();cancel();audio?.close()});
  draw();
}
