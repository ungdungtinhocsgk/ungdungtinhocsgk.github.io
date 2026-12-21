export function fingers({root,notify,finish}){
  const keys="1234567890",order="3816502479",names=["Út","Áp út","Giữa","Trỏ","Trỏ","Giữa","Áp út","Út"];
  let index=0;
  root.innerHTML=`<div class="board hands"><h2></h2><div class="numrow">${[...keys].map(k=>`<kbd>${k}</kbd>`).join("")}</div>
  <div class="palms">${["trái","phải"].map((side,s)=>`<div>${names.slice(s*4,s*4+4).map((n,i)=>`<button style="--lift:${[30,64,88,66][s?3-i:i]}px" aria-label="${n} ${side}">${n}<br><b>${"ASDFJKL;"[s*4+i]}</b></button>`).join("")}<strong>Tay ${side}</strong></div>`).join("")}</div></div>`;
  function draw(){
    root.querySelector("h2").textContent="Phím "+order[index]+" · "+(index+1)+"/10";
    root.querySelectorAll("kbd").forEach(k=>k.classList.toggle("lit",k.textContent===order[index]));
  }
  root.querySelectorAll("button").forEach((b,i)=>b.onclick=()=>{
    const correct=[0,1,2,3,3,4,4,5,6,7][keys.indexOf(order[index])];
    if(correct!==i)return notify("Thử lại nhé. Hãy bắt đầu từ hàng phím cơ sở.","no");
    notify("Đúng rồi! Gõ xong, đưa ngón tay về phím "+b.querySelector("b").textContent+".","yes");
    if(++index===10){
      root.querySelectorAll("button").forEach(b=>b.disabled=true);
      return finish("Em đã ghép đúng cả 10 phím số.");
    }
    draw();
  });
  draw();
}
export function links({root,notify,finish}){
  root.innerHTML=`<div class="mock-web"><div class="webbar">←　→　⟳　<span>Trang web mẫu · Vui Tết Trung thu</span></div><div class="festival">
    <div><h2>Video</h2><button class="lantern" data-link aria-label="Xem video đêm hội">🏮　▶　🏮</button><p>Đêm hội trăng rằm</p></div>
    <div><h2>Hình ảnh Tết Trung thu</h2><div class="moon">🌕　🐇　⭐</div><h3>Giới thiệu</h3>
    <p>Đêm rằm tháng Tám, các bạn nhỏ cùng nhau rước đèn và phá cỗ.</p><button data-link>Đọc tiếp về Tết Trung thu</button></div></div></div>`;
  root.onclick=e=>{
    const b=e.target.closest("[data-link]");
    if(!b)return notify("Con trỏ ở đây không đổi thành bàn tay. Hãy tìm một liên kết.","no");
    b.disabled=true;
    if(!root.querySelector("[data-link]:enabled"))return finish("Đúng rồi! Hình ảnh và dòng chữ đều có thể chứa siêu liên kết.");
    notify("Em tìm được một liên kết. Hãy tìm thêm một liên kết nữa.","yes");
  };
}
const norm=s=>s.normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase().replaceAll("đ","d").replace(/[^a-z0-9]+/g," ").trim();
export function search({root,notify,finish}){
  const places=[
    ["Văn Miếu – Quốc Tử Giám","Hà Nội","Văn Miếu được xây dựng năm 1070. Khuê Văn Các là một công trình nổi bật ở đây."],
    ["Bảo tàng Dân tộc học Việt Nam","Hà Nội","Nơi đây giới thiệu văn hóa của 54 dân tộc Việt Nam."],
    ["Văn Miếu Trấn Biên","Đồng Nai","Di tích gắn với truyền thống hiếu học ở vùng đất phương Nam."],
    ["Hồ Hoàn Kiếm","Hà Nội","Giữa hồ có Tháp Rùa. Cầu Thê Húc dẫn tới đền Ngọc Sơn."]
  ];
  root.innerHTML=`<div class="mock-web"><div class="webbar">←　→　⟳　<span>Máy tìm kiếm mô phỏng · 4 địa điểm</span></div>
    <form class="query"><h2>Tìm kiếm</h2><input type="search" aria-label="Từ khóa" placeholder="Nhập từ khóa" required><button class="primary">Tìm</button></form>
    <div class="results"></div></div>`;
  const results=root.querySelector(".results");
  root.querySelector("form").onsubmit=e=>{
    e.preventDefault();
    const words=norm(root.querySelector("input").value).split(" ").filter(Boolean);
    const hits=places.filter(p=>words.length&&words.every(w=>norm(p.join(" ")).split(" ").includes(w)));
    results.innerHTML=hits.map(p=>`<button data-place="${places.indexOf(p)}">${p[0]} · ${p[1]}</button><p>${p[2]}</p>`).join("");
    notify(!hits.length?"Thử từ khóa ngắn hơn, ví dụ “Văn Miếu”.":hits.length+" kết quả. Em hãy chọn đúng địa điểm cần tìm.");
    for(const b of results.querySelectorAll("button"))b.onclick=()=>{
      if(b.dataset.place!=="0")return notify("Địa điểm này chưa đúng. Tìm Văn Miếu ở Hà Nội nhé.","no");
      finish("Em đã tìm được Văn Miếu – Quốc Tử Giám. Hãy kể cho bạn một điều em vừa đọc.");
    };
  };
}

export function files({root,notify,finish,task,signal,img}){
  const move=task.mode==="move";
  let seq=0,current,selected,clip,touch;
  const disk={name:"Du lieu (D:)",icon:"disk",id:seq++,children:[]};
  function add(parent,name,icon="folder"){
    const n={id:seq++,name,parent,icon,children:[]};
    parent.children.push(n);
    return n;
  }
  const room=add(disk,"Lop 4A"),one=add(room,"Nhom 1"),two=add(room,"Nhom 2");
  add(one,"Dang Khoa");add(one,"Gia Minh");
  const an=add(move?one:two,"Thu An");
  add(two,"Tran Huy");add(two,"Viet Anh");
  if(!move){add(disk,"Anh chup.jpg","picture");add(disk,"Bai trinh chieu.pptx","slides")}
  current=move?one:an;
  const find=(p,s)=>p?.children.find(c=>norm(c.name)===norm(s));
  const byId=new Map();
  function tree(dir,n=0){
    byId.set(dir.id,dir);
    return `<button data-tree="${dir.id}" style="padding-left:${10+14*n}px" class="${current===dir?"active":""}">${img(dir.icon)}<span></span></button>`+
      dir.children.filter(c=>c.icon==="folder").map(c=>tree(c,n+1)).join("");
  }
  function open(n){
    if(!n||(n!==disk&&n.icon!=="folder"))return;
    current=n;selected=null;draw();
  }
  function cut(n){n.parent.children.splice(n.parent.children.indexOf(n),1)}
  function contains(a,b){return b && (a===b||contains(a,b.parent))}
  function copy(n,p){const c=add(p,n.name,n.icon);for(const child of n.children)copy(child,c);return c}
  function action(cmd){
    if(cmd==="up")return open(current.parent);
    if(["copy","cut"].includes(cmd)&&selected){
      clip={node:selected,cmd};
      return notify((cmd==="copy"?"Đã sao chép ":"Đã cắt ")+selected.name+". Chọn nơi đến rồi nhấn Paste.");
    }
    if(cmd==="paste"&&clip){
      const {node,cmd:mode}=clip;
      if(contains(node,current)||find(current,node.name))return notify("Chọn thư mục khác, không trùng tên và không nằm trong thư mục đang chuyển.","no");
      if(mode==="cut"){
        cut(node);node.parent=current;current.children.push(node);clip=null;
      }else copy(node,current);
      selected=null;return draw();
    }
    if(cmd!=="add"&&!selected)return;
    if(!["add","rename","delete"].includes(cmd))return;
    const dlg=root.querySelector("dialog"),del=cmd==="delete";
    dlg.innerHTML=`<form><h2>${del?"Xóa mục đã chọn?":cmd==="add"?"New folder":"Rename"}</h2>
    ${del?"<p></p>":'<input required maxlength="38" aria-label="Tên mới">'}<div role="alert"></div>
    <button type="button">Hủy</button><button class="primary">${del?"Xóa":"OK"}</button></form>`;
    const field=dlg.querySelector("input");
    if(del)dlg.querySelector("p").textContent=selected.name;
    else field.value=cmd==="add"?"New folder":selected.name;
    dlg.querySelector("button").onclick=()=>dlg.close();
    dlg.querySelector("form").onsubmit=e=>{
      e.preventDefault();
      if(del){
        if(clip&&contains(selected,clip.node))clip=null;
        cut(selected);
      }else{
        let name=field.value.trim();
        if(cmd==="rename"&&selected.icon!=="folder"&&!name.includes("."))name+="."+selected.name.split(".").at(-1);
        const duplicate=find(current,name);
        if(!norm(name)||/[\\/:*?"<>|]/.test(name)||duplicate&&(cmd==="add"||duplicate!==selected)){
          dlg.querySelector("[role=alert]").textContent="Tên không hợp lệ hoặc đã có. Em hãy chọn tên khác.";return;
        }
        if(cmd==="add")add(current,name);
        else selected.name=name;
      }
      dlg.close();selected=null;draw();
    };
    dlg.showModal();field?.select();
  }
  function draw(){
    byId.clear();
    const photos=find(two,"Hinh anh"),work=find(two,"Bai tap nhom");
    const goals=move?[[an.parent===two,"Cut thư mục Thu An ở Nhom 1, mở Nhom 2 rồi Paste."]]:[
      [!!((find(an,"Bai tap")||work)&&(find(an,"Hinh anh")||photos)),"Trong Thu An tạo Hinh anh và Bai tap."],
      [find(find(an,"Hinh anh")||photos,"Anh chup.jpg")?.icon==="picture","Copy Anh chup.jpg từ ổ D vào Hinh anh."],
      [find(find(an,"Bai tap")||work,"Hoten_lop_bai 1.pptx")?.icon==="slides","Copy tệp trình chiếu từ ổ D vào Bai tap, đổi tên thành Hoten_lop_bai 1."],
      [work&&!find(an,"Bai tap"),"Chuyển Bai tap sang Nhom 2, đổi tên thành Bai tap nhom."],
      [photos&&!find(an,"Hinh anh"),"Sao chép Hinh anh sang Nhom 2 rồi xóa bản ở Thu An."]];
    const commands={up:"↑",add:"New folder",cut:"Cut",copy:"Copy",paste:"Paste",rename:"Rename",delete:"Delete"};
    root.innerHTML=`<div class="filelab"><div class="win"><div class="ribbon"><strong>Home</strong>${Object.entries(commands).map(([k,v])=>`<button data-op="${k}" ${move&&["add","rename","delete"].includes(k)?"disabled":""}>${v}</button>`).join("")}</div>
      <div class="address"></div><div class="panels"><div>${tree(disk)}</div><div>${current.children.map(n=>{
        byId.set(n.id,n);return `<button data-item="${n.id}">${img(n.icon)}<span></span></button>`;
      }).join("")||"Thư mục trống"}</div></div></div>
      <aside><h2>Hình ${move?"15":"22"}</h2>${goals.map(([ok,t])=>`<p class="${ok?"yes":""}">${ok?"✓":"○"} ${t}</p>`).join("")}<small>Ổ đĩa mô phỏng · Nháy đúp để mở thư mục.</small></aside></div><dialog></dialog>`;
    const path=[];for(let p=current;p;p=p.parent)path.unshift(p.name);
    root.querySelector(".address").textContent=path.join("　›　");
    root.querySelectorAll(".panels button").forEach(b=>b.querySelector("span").textContent=byId.get(+(b.dataset.tree??b.dataset.item)).name);
    if(goals.every(([ok])=>ok))finish("Cây thư mục đã đúng. Em hãy xem lại các tệp và thư mục vừa chuyển.");
    else {document.querySelector("#next").hidden=true;notify(clip?"Đang giữ "+clip.node.name+". Chọn Paste để dán vào đây.":task.prompt)}
  }
  root.onpointerdown=e=>touch=e.pointerType!=="mouse";
  root.onclick=e=>{
    const b=e.target.closest("button");
    if(!b)return;
    if(b.dataset.op)return action(b.dataset.op);
    if(b.dataset.tree)return open(byId.get(+b.dataset.tree));
    if(!b.dataset.item)return;
    const node=byId.get(+b.dataset.item);
    if(selected===node&&(touch||e.detail===2||e.detail===0))return open(node);
    selected=node;
    root.querySelectorAll("[data-item]").forEach(el=>el.classList.toggle("active",el===b));
  };
  document.addEventListener("keydown",e=>{
    if(root.querySelector("dialog[open]"))return;
    const cmd=e.ctrlKey?({x:"cut",c:"copy",v:"paste"})[e.key.toLowerCase()]:({Delete:"delete",F2:"rename"})[e.key];
    const button=root.querySelector('[data-op="'+cmd+'"]');
    if(button&&!button.disabled){e.preventDefault();action(cmd)}
  },{signal});
  draw();
}
