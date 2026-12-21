const build=[
  ["D","Truyen tranh"],["D","Truyen co tich"],
  ["Truyen tranh","Do-re-mon"],["Truyen tranh","Trang Quynh"],["Truyen tranh","Co-nan"]
];
const shelf=[
  ["D","GIA SACH CUA EM"],["GIA SACH CUA EM","Truyen tho"],["GIA SACH CUA EM","Sach vo"],
  ["Truyen tho","Tho hoc tro"],["Truyen tho","Truyen co tich"],["Truyen tho","Truyen tranh"],
  ["Sach vo","Sach giao khoa"],["Sach vo","Vo viet"]
];
const norm=s=>s.normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase().replaceAll("đ","d").trim().replace(/\s+/g," ");
export function files({root,notify,finish,esc,img,task,signal}){
  const mode=task.mode;
  let counter=0;
  const node=(name,parent=null,art="folder")=>{
    const item={id:counter++,name,parent,art,children:[]};
    if(parent)parent.children.push(item);
    return item;
  };
  const pc=node("This PC",null,"monitor");
  const disk=node("Local Disk (D:)",pc,"disk");
  const goals=mode==="shelf"?shelf:build;
  const match=(dir,name)=>dir?.children.find(x=>norm(x.name)===norm(name));
  if(mode==="edit"||mode==="find"){
    for(const [dir,name] of build)node(name,dir==="D"?disk:match(disk,dir));
  }
  const target=mode==="find"?node("Anh.jpg",match(disk,"Truyen tranh"),"image"):null;
  if(target)node("Danh muc sach.xlsx",disk,"slides");
  const comics=match(disk,"Truyen tranh");
  const renameTarget=match(comics,"Do-re-mon");
  const removeTarget=match(comics,"Co-nan");
  let here=mode==="edit"?disk:pc,selected=null,found=false;
  const findDir=id=>{
    function visit(dir){
      if(dir.id===id)return dir;
      for(const child of dir.children){
        const result=visit(child);
        if(result)return result;
      }
    }
    return visit(pc);
  };
  function instructions(){
    if(mode==="find")return [[found,"Mở ổ D, vào Truyen tranh và tìm tệp Anh.jpg."]];
    if(mode==="edit"){
      const renamed=match(match(disk,"Truyen tranh"),"Hoang tu Ech")===renameTarget;
      const removed=!comics.children.includes(removeTarget);
      return [[renamed,"Trong Truyen tranh, đổi Do-re-mon thành Hoang tu Ech."],[removed,"Xoá thư mục Co-nan trong Truyen tranh."]];
    }
    const dirs={D:disk};
    return goals.map(([dir,name])=>{
      dirs[name]=match(dirs[dir],name);
      return [!!dirs[name],`${dir==="D"?"D:":dir}  ›  ${name}`];
    });
  }
  const tree=(dir,level=0)=>`<button data-tree="${dir.id}" class="${dir===here?"chosen":""}" style="padding-left:${10+14*level}px">${img(dir.art)}${esc(dir.name)}</button>${dir.children.filter(x=>x.art==="folder"||x===disk).map(x=>tree(x,level+1)).join("")}`;
  function path(dir){
    return (dir.parent?path(dir.parent)+" › ":"")+esc(dir.name);
  }
  function draw(){
    const steps=instructions();
    const editable=selected?.art==="folder";
    root.innerHTML=`<div class="workspace">
      <div class="explorer">
        <div class="file-heading">This PC</div><div class="ribbon"><strong>Home</strong>
          <button data-op="up" ${here===pc?"disabled":""}>↑ Lên</button>
          <button data-op="add" ${here===pc||mode==="find"?"disabled":""}>${img("folder")} New folder</button>
          <button data-op="rename" ${editable&&mode!=="find"?"":"disabled"}>Rename</button>
          <button data-op="delete" ${editable&&mode!=="find"?"":"disabled"}>Delete</button>
        </div>
        <div class="address">${path(here)}</div>
        <div class="panes">
          <div class="tree">${tree(pc)}</div>
          <div class="contents">${here.children.map(item=>`<button data-node="${item.id}" aria-pressed="${item===selected}">${img(item.art)}<span>${esc(item.name)}</span></button>`).join("")||'<p>Thư mục trống</p>'}</div>
        </div>
        <div class="status">${here.children.length} mục · Ổ đĩa mô phỏng</div>
      </div>
      <aside><h2>${mode==="find"?"Tìm tệp":mode==="edit"?"Chỉnh sửa":"Tạo cây thư mục"}</h2>
      <p>${mode==="find"?"Nháy đúp để mở tệp.":mode==="edit"?"Chọn thư mục rồi dùng Rename để đổi tên hoặc Delete để xoá.":"Mở thư mục cha, chọn New folder, gõ tên rồi nhấn Enter."}</p>
      <ul>${steps.map(([done,text])=>`<li class="${done?"checked":""}">${text}</li>`).join("")}</ul></aside>
      </div><dialog><form></form></dialog>`;
    if(steps.every(([done])=>done))finish("Em đã hoàn thành các thao tác với tệp và thư mục.");
    else{
      document.querySelector("#next").hidden=true;
      notify("Nháy đúp ở khung bên phải hoặc chọn thư mục bên trái. Trên máy tính bảng, chạm để chọn, chạm lại để mở.");
    }
  }
  function open(item){
    if(item===target){
      found=true;
      draw();
      const dialog=root.querySelector("dialog");
      dialog.innerHTML=`<div class="preview">${img("picture")}<h2>Anh.jpg</h2><button class="primary">Đóng</button></div>`;
      dialog.querySelector("button").onclick=()=>dialog.close();
      dialog.showModal();
    }else if(["disk","folder","monitor"].includes(item.art)){
      here=item;
      selected=null;
      draw();
    }else notify("Đây là tệp bảng tính. Hãy tìm tệp ảnh có đuôi .jpg.","no");
  }
  function edit(op){
    if(op==="up")return here.parent&&open(here.parent);
    if(mode==="find"||here===pc||op!=="add"&&selected?.art!=="folder")return;
    if(root.querySelector(".contents form"))return;
    const dialog=root.querySelector("dialog"),form=dialog.querySelector("form");
    const del=op==="delete",rename=op==="rename";
    if(del){
      form.innerHTML=`<h2>Xoá thư mục</h2><p>Em muốn xoá “${esc(selected.name)}” và các mục bên trong?</p>
        <div><button type="button" data-cancel>Huỷ</button><button class="primary">Xoá</button></div>`;
      form.querySelector("[data-cancel]").onclick=()=>dialog.close();
      dialog.showModal();
    }else{
      form.innerHTML=`${img("folder")}<input aria-label="Tên thư mục" required maxlength="52" autocomplete="off" value="${rename?esc(selected.name):"New folder"}">
        <button class="primary" aria-label="Đồng ý">✓</button><button type="button" data-cancel aria-label="Huỷ">×</button><p role="alert"></p>`;
      if(rename)root.querySelector(`[data-node="${selected.id}"]`).replaceWith(form);
      else root.querySelector(".contents").append(form);
      form.querySelector("[data-cancel]").onclick=draw;
      form.onkeydown=e=>{if(e.key==="Escape")draw();};
    }
    const input=form.querySelector("input");
    input?.focus();
    input?.select();
    form.onsubmit=e=>{
      e.preventDefault();
      const name=input?.value.trim();
      const warn=text=>form.querySelector("[role=alert]").textContent=text;
      if(!del){
        if(!name||/[\\/:*?"<>|]/.test(name)||name.endsWith("."))return warn("Hãy nhập tên thư mục hợp lệ.");
        const duplicate=match(here,name);
        if(duplicate&&(!rename||duplicate!==selected))return warn("Tên này đã có trong thư mục.");
      }
      if(del){
        here.children.splice(here.children.indexOf(selected),1);
        selected=null;
      }else if(rename){
        selected.name=name;
      }else selected=node(name,here);
      dialog.close();
      draw();
    };
  }
  root.onclick=e=>{
    const btn=e.target.closest("button");
    if(!btn||btn.closest("dialog,form")||root.querySelector(".contents form"))return;
    if(btn.dataset.op)return edit(btn.dataset.op);
    if(btn.dataset.tree)return open(findDir(+btn.dataset.tree));
    if(btn.dataset.node){
      selected=findDir(+btn.dataset.node);
      if(e.detail===2||e.detail===0||e.pointerType==="touch"&&(mode==="find"||selected===disk||btn.getAttribute("aria-pressed")==="true"))return open(selected);
      for(const b of root.querySelectorAll("[data-node]"))b.setAttribute("aria-pressed",String(b===btn));
      for(const op of ["rename","delete"])root.querySelector(`[data-op="${op}"]`).disabled=selected.art!=="folder"||mode==="find";
      if(e.pointerType==="touch")notify("Chạm lại để mở hoặc chọn lệnh trên thanh công cụ.");
    }
  };
  document.addEventListener("keydown",e=>{
    if(root.querySelector("dialog[open],.contents form"))return;
    if(e.key==="F2"||e.key==="Delete"){e.preventDefault();edit(e.key==="F2"?"rename":"delete");}
    if(e.ctrlKey&&e.shiftKey&&e.key.toLowerCase()==="n"){e.preventDefault();edit("add");}
  },{signal});
  draw();
}
