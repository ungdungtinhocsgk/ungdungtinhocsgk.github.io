import {dragCards} from "./practice.js?v=3";
// Original diagrams are drawn in board coordinates. The controls remain real buttons.
const svg=(body,box="0 0 400 200")=>`<svg aria-hidden="true" viewBox="${box}" fill="none" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
const keys=Array.from({length:4},(_,r)=>Array.from({length:14},(_,i)=>`<rect x="${40+i*12}" y="${161+r*7}" rx="1" width="10" height="5" fill="#56606d"/>`).join("")).join("");
const pc=svg(`
  <defs><linearGradient id="sky" x2=".9" y2="1"><stop stop-color="#95e2fc"/><stop offset="1" stop-color="#2372bc"/></linearGradient></defs>
  <ellipse cx="194" cy="184" rx="184" ry="12" fill="#e2e4ec"/>
  <path d="M169 131 Q230 115 281 125M193 165Q220 118 281 130M249 160Q225 115 284 133" stroke="#57616c" stroke-width="2"/>
  <path fill="#303841" d="M119 111h24v27l29 6v5H90v-5l29-6z"/>
  <rect x="32" y="9" width="203" height="121" rx="5" fill="#333a40"/>
  <rect x="38" y="15" width="191" height="106" fill="url(#sky)"/>
  <circle cx="219" cy="126" r="2" fill="#7adb45"/>
  <path d="M278 9H354L371 25V146H288L278 130Z" fill="#464c50"/>
  <rect x="288" y="22" width="83" height="124" fill="#242a30" rx="3"/>
  <path stroke="#535b61" stroke-width="9" d="M300 38h59m-59 14h59m-59 14h59"/>
  <circle cx="329" cy="99" r="13" fill="#343e48" stroke="#868f98" stroke-width="2"/>
  <path d="M329 91v8m-4-5a7 7 0 1 0 8 0" stroke="#63d4ff" stroke-width="2"/>
  <path d="M32 157H211L223 190H21Z" fill="#222831"/>${keys}
  <rect x="92" y="182" width="60" height="5" rx="2" fill="#929ca6"/>
  <path d="M225 153h84l12 41h-83Z" fill="#4e99d0"/>
  <ellipse cx="261" cy="173" rx="15" ry="20" fill="#303237"/>
  <path d="M261 154v14m-13 0h26" stroke="#828689" stroke-width="2"/>
`);
const remoteScreen=channel=>svg(`<rect x="10" y="7" width="380" height="172" rx="8" fill="#252937"/>
  <path d="M176 170h48l-4 17h41v7H139v-7h41Z" fill="#202632"/>
  <rect x="18" y="15" width="364" height="155" fill="${channel===3?"#8bcf49":"#204882"}"/>
  ${channel===3?`<path d="M24 21H376V163H24ZM200 21V163M24 55H62V130H24M376 55H338V130H376" stroke="#fff" stroke-width="3"/><circle cx="200" cy="93" r="32" stroke="#fff" stroke-width="3"/><circle cx="172" cy="101" r="9" fill="white" stroke="#234"/><path d="M172 96l4 4-2 5h-5l-2-5Z" fill="#222"/>${[93,133,244,272].map((x,i)=>`<g transform="translate(${x} ${i%2?80:115})"><path d="M-7 8L-10 21M6 8L11 20" stroke="#20304a" stroke-width="5"/><rect x="-9" y="-8" width="18" height="21" rx="4" fill="${i<2?"#ea394d":"#047ec7"}"/><circle cy="-12" r="8" fill="#ffd5a2"/></g>`).join("")}`:""}
  <text x="${channel===3?66:200}" y="${channel===3?43:110}" text-anchor="middle" fill="white" font-weight="bold" font-size="${channel===3?21:43}">Kênh ${channel}</text>`);

export function devices({root,finish,notify}){
  const parts=["Màn hình","Thân máy","Bàn phím","Chuột"];
  let step=0;
  root.innerHTML=`<div class="scene hardware"><div class="device">${pc}
    ${parts.map((name,i)=>`<button data-part="${i}" aria-label="Bộ phận ${i+1}"><b>${i+1}</b></button>`).join("")}
    </div><div><h2></h2><ol></ol></div></div>`;
  const order=[0,2,1,3];
  const ask=()=>root.querySelector("h2").textContent="Tìm "+parts[order[step]].toLowerCase()+" trên hình.";
  ask();
  notify("Hình 8 · Nháy vào bộ phận tương ứng trên máy tính để bàn.");
  root.onclick=e=>{
    const button=e.target.closest("[data-part]");
    if(!button||button.disabled)return;
    const id=Number(button.dataset.part);
    if(id!==order[step])return notify("Chưa đúng. Em quan sát lại hình nhé.","no");
    button.disabled=true;
    root.querySelector("ol").insertAdjacentHTML("beforeend",`<li value="${id+1}">${parts[id]}</li>`);
    if(++step===parts.length){
      root.querySelector("h2").textContent="Các bộ phận cơ bản";
      return finish();
    }
    ask();notify("Đúng rồi! Tìm tiếp bộ phận được hỏi.","yes");
  };
}
export function remote({root,notify,finish}){
  root.innerHTML=`<div class="scene television"><div><h2>Chuyển sang kênh 3 để xem bóng đá.</h2>
    <div class="tv">${remoteScreen(2)}</div><p>Hình 5 · Điều khiển ti vi</p></div>
    <div class="handset">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-channel="${n}">${n}</button>`).join("")}</div></div>`;
  notify("Em hãy chọn phím trên điều khiển từ xa.");
  root.onclick=e=>{
    const button=e.target.closest("[data-channel]");
    if(!button)return;
    const channel=Number(button.dataset.channel);
    root.querySelector(".tv").innerHTML=remoteScreen(channel);
    if(channel!==3)return notify(`Ti vi đang chiếu kênh ${channel}. Em tìm kênh bóng đá nhé.`,"no");
    root.querySelectorAll("button").forEach(b=>b.disabled=true);
    finish("Ti vi nhận tín hiệu từ phím 3, xử lí rồi chuyển sang kênh 3.");
  };
}
export function desktop({root,finish,notify,signal,img}){
  const steps=[
    "Nhấn nút nguồn trên thân máy, sau đó bật màn hình.",
    "Nháy một lần vào tệp Kế hoạch học tập.",
    "Nháy nút phải vào tệp. Trên màn hình cảm ứng, nhấn giữ.",
    "Nháy vào khoảng trống trên màn hình để đóng bảng chọn.",
    "Kéo tệp Kế hoạch học tập vào ô nét đứt.",
    "Nháy đúp vào biểu tượng soạn thảo để mở cửa sổ.",
    "Đóng cửa sổ bằng nút × ở góc trên bên phải.",
    "Dùng Start, chọn Power rồi chọn Shut down.",
    "Nhấn nút nguồn trên màn hình rời để tắt màn hình."
  ];
  root.innerHTML=`<div class="pc-lab"><div class="screen-frame">
    <div class="screen"><div class="wall" hidden>
      <span class="shortcut">${img("monitor")}This PC</span>
      <button data-pc="editor"><b>W</b>Soạn thảo</button>
      <button data-pc="doc">${img("paper")}Kế hoạch học tập.docx</button>
      <div class="drop" hidden></div>
      <div class="popup context" hidden>Open<hr>Copy<br>Delete<br>Rename<hr>Properties</div>
      <div class="editor" hidden><strong>Văn bản mới</strong><button data-pc="close" aria-label="Đóng">×</button><p>File　 Home　 Insert　 View</p><div></div></div>
      <div class="start-menu" hidden><button data-pc="shutdown" hidden>Shut down</button><button data-pc="power">⏻ Power</button></div>
      <div class="task-strip"><button data-pc="start">⊞ Start</button></div>
    </div></div>
    <button data-pc="screen" aria-label="Nút nguồn màn hình">⏻</button></div>
    <div class="tower"><i></i><i></i><button data-pc="tower" aria-label="Nút nguồn thân máy">⏻</button></div></div>`;
  const get=s=>root.querySelector(s),by=name=>get(`[data-pc="${name}"]`);
  const file=by("doc"),wall=get(".wall"),drop=get(".drop");
  let step=0,drag,press,touchAt=0;
  function advance(){notify(steps[++step]);}
  function menu(){
    if(step!==2)return;
    get(".context").hidden=false;
    advance();
  }
  function launch(){
    if(step!==5)return;
    get(".editor").hidden=false;
    advance();
  }
  notify(steps[0]);
  root.onclick=e=>{
    const button=e.target.closest("[data-pc]");
    const cmd=button?.dataset.pc;
    if(step===0&&cmd==="tower"){
      button.classList.add("lit");notify("Bây giờ, bật màn hình.");
    }else if(step===0&&cmd==="screen"&&by("tower").classList.contains("lit")){
      button.classList.add("lit");wall.hidden=false;advance();
    }else if(step===1&&cmd==="doc"){
      file.classList.add("selected");advance();
    }else if(step===3&&e.target===wall){
      get(".context").hidden=true;drop.hidden=false;advance();
    }else if(step===5&&cmd==="editor"){
      const now=performance.now();
      if(e.detail===2||e.detail===0||now-touchAt<550)launch();
      touchAt=now;
    }else if(step===6&&cmd==="close"){
      get(".editor").hidden=true;advance();
    }else if(step===7){
      if(cmd==="start")get(".start-menu").hidden=!get(".start-menu").hidden;
      if(cmd==="power")by("shutdown").hidden=false;
      if(cmd==="shutdown"){
        wall.hidden=true;by("tower").classList.remove("lit");advance();
      }
    }else if(step===8&&cmd==="screen"){
      button.classList.remove("lit");step++;finish("Máy tính và màn hình đã tắt đúng cách.");
    }
  };
  root.oncontextmenu=e=>{e.preventDefault();if(file.contains(e.target))menu();};
  file.onpointerdown=e=>{
    if(step===2&&e.pointerType!=="mouse")press=setTimeout(menu,500);
    if(step!==4||e.button!==0||!e.isPrimary)return;
    file.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY};
  };
  file.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return;
    file.style.transform=`translate(${e.clientX-drag.x}px,${e.clientY-drag.y}px)`;
  };
  function release(e){
    clearTimeout(press);
    if(drag?.id!==e.pointerId)return;
    drag=null;file.style.transform="";
    const r=drop.getBoundingClientRect(),f=file.getBoundingClientRect();
    if(e.type==="pointerup"&&Math.abs(e.clientX-r.left-r.width/2)<(r.width+f.width*.5)/2&&Math.abs(e.clientY-r.top-r.height/2)<(r.height+f.height*.5)/2){
      file.classList.add("moved");drop.hidden=true;advance();
    }
  }
  file.onpointerup=file.onpointercancel=file.onlostpointercapture=release;
  signal.addEventListener("abort",()=>clearTimeout(press));
}

export function tree({root,notify,finish,esc,signal}){
  const branches=["Học tập","Làm việc nhà","Giải trí","Thể thao"];
  const leaves=[["Đá bóng",3],["Nhảy dây",3],["Xem hoạt hình",2],["Nấu ăn",1],["Học Toán",0],["Đọc sách",0]];
  root.innerHTML=`<div class="scene hobbies"><div class="tree-art">
    ${svg('<path d="M200 260V45M200 100L70 43M200 95L305 32M200 194L56 151M200 202L325 144" stroke="#6f4028" stroke-width="12"/><path d="M113 64V25M303 154L359 167M100 165L55 186" stroke="#6f4028" stroke-width="5"/>',"0 0 400 270")}
    ${branches.map((b,i)=>`<button data-bin data-branch="${i}">${b}</button>`).join("")}
    <strong>CÂY SỞ THÍCH</strong></div>
    <div class="leaf-list"><h2>Trò chơi dán sở thích</h2>
    ${leaves.map(([name],i)=>`<button data-card data-leaf="${i}">${esc(name)}</button>`).join("")}</div></div>`;
  let selected=null,found=0;
  notify("Kéo lá vào cành phù hợp hoặc chọn lá rồi chọn cành.");
  dragCards(root,(leaf,branch)=>{
    select(leaf);
    attach(branch);
  },signal);
  function select(leaf){
    selected?.setAttribute("aria-pressed","false");
    selected=leaf;
    leaf.setAttribute("aria-pressed","true");
    notify("Dán lá “"+leaf.textContent+"” vào cành nào?");
  }
  function attach(branch){
    if(leaves[+selected.dataset.leaf][1]!==+branch.dataset.branch)return notify("Cành này chưa thích hợp. Em thử lại nhé.","no");
    const text=document.createElement("span");
    text.textContent=selected.textContent;branch.append(text);
    selected.remove();selected=null;
    if(++found===leaves.length)return finish("Em đã gắn đủ lá vào bốn cành của cây sở thích.");
    notify("Đúng rồi! Em hãy chọn lá tiếp theo.","yes");
  }
  root.onclick=e=>{
    const leaf=e.target.closest("[data-leaf]"),branch=e.target.closest("[data-branch]");
    if(leaf)select(leaf);
    else if(branch&&selected)attach(branch);
  };
}
