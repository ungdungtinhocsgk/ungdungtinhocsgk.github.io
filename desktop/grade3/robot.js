const levels={
  flag:{goal:4,blocks:[0,2,5,7,11,14,16,18,21],label:"Đưa rô-bốt tới lá cờ."},
  book:{goal:4,books:[10],blocks:[6,11,13,16],label:"Nhặt sách trước khi tới cờ."},
  branchBook:{goal:2,books:[5],balls:[9],blocks:[7,11,13,17],label:"Đi qua ô có sách rồi tới cờ."},
  branchBall:{goal:2,books:[5],balls:[9],blocks:[7,11,13,17],label:"Đi qua ô có bóng rồi tới cờ."},
  collect:{books:[0,8,20],balls:[4,16,24],blocks:[],label:"Nhặt hết 6 đồ vật trong 2 phút."},
};
export function robot({root,img,task,signal,notify,finish,render}){
  const {goal,blocks,books=[],balls=[],label}=levels[task.mode];
  const collect=task.mode==="collect";
  const targets=collect?[...books,...balls]:task.mode==="branchBall"?balls:books;
  const start=collect?12:22;
  let pos=start,angle=0,commands=[],run,clock,deadline,active=false,over=false;
  const taken=new Set();
  const arrows={L:"↶",F:"↑",R:"↷"};
  const labels={L:"Quay trái",F:"Tiến 1 ô",R:"Quay phải"};
  root.innerHTML=`<section class="lab robot-lab">
    <div class="garden">
      <div class="field">${Array.from({length:25},(_,i)=>{
        const art=blocks.includes(i)?"tree":i===goal?"flag":books.includes(i)?"book":balls.includes(i)?"ball":"";
        return `<div data-cell="${i}">${art?img(art,({tree:"Cây",flag:"Đích",book:"Sách",ball:"Bóng"})[art]):""}</div>`;
      }).join("")}
      <div id="bot">${img("robot","Rô-bốt")}<span></span></div></div>
    </div>
    <div class="program">
      <h1>${label}</h1>
      <div class="robot-state"></div>
      <div class="commands">${Object.entries(labels).map(([k,label])=>`<button data-cmd="${k}"><b>${arrows[k]}</b>${label}</button>`).join("")}</div>
      <div class="program-label"><b>Dãy lệnh</b><button data-edit="undo">⌫ Xoá cuối</button><button data-edit="clear">Xoá hết</button></div>
      <div class="queue"></div>
      <div class="run"><button class="primary" data-run>▶ Chạy</button><button data-stop>■ Dừng</button><button data-reset>↺ Từ đầu</button></div>
    </div></section>`;
  const $=sel=>root.querySelector(sel);
  const state=$(".robot-state"),bot=$("#bot"),queue=$(".queue");
  function position(){
    bot.style.transform=`translate(${pos%5*100}%,${Math.floor(pos/5)*100}%)`;
    bot.querySelector("span").style.transform=`rotate(${angle*90}deg)`;
    const time=collect?` · ${deadline?Math.max(0,Math.ceil((deadline-Date.now())/1000)):120} giây`:"";
    state.textContent=`Hướng ${["lên","phải","xuống","trái"][((angle%4)+4)%4]}${targets.length?` · Đã nhặt ${taken.size}/${targets.length}`:""}${time}`;
  }
  function update(){
    queue.innerHTML=commands.map((k,i)=>`<button title="Bỏ lệnh ${i+1} · ${labels[k]}" data-remove="${i}">${arrows[k]}</button>`).join("")||"<span>Chọn lệnh ở trên</span>";
    for(const b of root.querySelectorAll("[data-cmd],[data-remove],[data-edit],[data-run]"))b.disabled=active||over;
    $("[data-stop]").disabled=!active;
    if(!commands.length)$("[data-run]").disabled=true;
    position();
  }
  function halt(){
    clearInterval(run);
    active=false;
    update();
  }
  function tick(){
    if(Date.now()>=deadline){
      over=true;
      halt();
      clearInterval(clock);
      notify("Hết giờ! Nhấn Từ đầu để thử lượt mới.","no");
    }else position();
  }
  function play(){
    if(active||over||!commands.length)return;
    active=true;
    if(!collect){
      pos=start;
      angle=0;
      taken.clear();
      for(const item of root.querySelectorAll("[data-cell] img"))item.hidden=false;
    }else if(!deadline){
      deadline=Date.now()+120000;
      clock=setInterval(tick,500);
    }
    let i=0;
    update();
    notify("Quan sát mũi tên chỉ hướng của rô-bốt.");
    run=setInterval(()=>{
      const action=commands[i];
      const current=queue.children[i];
      queue.querySelector(".current")?.classList.remove("current");
      current.classList.add("current");
      queue.scrollTop=current.offsetTop;
      if(action==="F"){
        const d=((angle%4)+4)%4;
        const next=pos+[-5,1,5,-1][d];
        if(next<0||next>24||Math.abs(next%5-pos%5)>1||blocks.includes(next)){
          if(collect)commands=[];
          halt();
          return notify(`Lệnh ${i+1} gặp vật cản hoặc ra ngoài sân. Hãy đổi hướng.`,"no");
        }
        pos=next;
        if(targets.includes(pos)){
          taken.add(pos);
          $(`[data-cell="${pos}"] img`).hidden=true;
        }
      }else angle+=action==="R"?1:-1;
      position();
      if((collect||pos===goal)&&taken.size===targets.length){
        over=true;
        clearInterval(clock);
        halt();
        return finish(collect?"Em đã nhặt đủ 6 đồ vật!":"Rô-bốt đã hoàn thành nhiệm vụ!");
      }
      if(++i===commands.length){
        if(collect)commands=[];
        halt();
        notify(collect?"Tiếp tục từ ô hiện tại.":pos===goal?"Em cần nhặt đúng đồ vật trước khi tới cờ.":"Chưa tới đích. Thêm hoặc sửa lệnh rồi chạy lại từ đầu nhé.");
      }
    },440);
  }
  function append(cmd){
    if(over||active)return;
    if(commands.length>=40)return notify("Mỗi lượt tối đa 40 lệnh.");
    commands.push(cmd);
    update();
    queue.scrollTop=queue.scrollHeight;
  }
  root.onclick=e=>{
    const btn=e.target.closest("button");
    if(!btn)return;
    const data=btn.dataset;
    if(data.cmd)return append(data.cmd);
    if("reset" in data)return render();
    if("run" in data)return play();
    if("stop" in data){ halt(); return notify("Đã dừng. Em có thể sửa dãy lệnh."); }
    if("remove" in data)commands.splice(Number(data.remove),1);
    if(data.edit==="undo")commands.pop();
    if(data.edit==="clear")commands=[];
    update();
  };
  document.addEventListener("keydown",e=>{
    const cmd=({ArrowLeft:"L",ArrowUp:"F",ArrowRight:"R"})[e.key];
    if(cmd){e.preventDefault();append(cmd);}
  },{signal});
  signal.addEventListener("abort",()=>{ clearInterval(run); clearInterval(clock); });
  notify(collect?"Đồng hồ bắt đầu khi em nhấn Chạy. Mỗi lượt tiếp tục từ ô vừa đến.":"Chọn lệnh rồi nhấn Chạy. Mỗi lần chạy bắt đầu ở ô xuất phát.");
  update();
}
