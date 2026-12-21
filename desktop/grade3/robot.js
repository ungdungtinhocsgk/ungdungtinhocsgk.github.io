// Figures 83 and 84 use four rows. Only the group activity in figure 88 uses five.
const levels={
  flag:{goal:6,start:12,items:{},figure:"83a",label:"Đưa rô-bốt tới lá cờ."},
  book:{goal:5,start:15,items:{8:"book"},target:8,figure:"83b",label:"Nhặt sách rồi về đích."},
  branchBook:{goal:5,start:15,items:{8:"book",10:"globe"},target:8,figure:"84",label:"Đi qua ô có sách rồi về đích."},
  branchBall:{goal:5,start:15,items:{8:"book",10:"globe"},target:10,figure:"84",label:"Đi qua ô có quả cầu rồi về đích."},
  collect:{start:12,figure:"88",items:{0:"dog",3:"ball",14:"cat",15:"flower",18:"leaf",20:"bag",21:"melon",22:"candy",24:"ball"},label:"B và C thay nhau chỉ đường cho A."},
};
const names={finish:"Đích",book:"Sách",globe:"Quả cầu",ball:"Bóng",dog:"Chó",cat:"Mèo",flower:"Hoa",leaf:"Lá",bag:"Cặp sách",melon:"Dưa",candy:"Kẹo"};
export function robot({root,img,task,signal,notify,finish,render}){
  const {goal,start,items,figure,target,label}=levels[task.mode];
  const collect=task.mode==="collect";
  const size=collect?5:4;
  const targets=collect?Object.keys(items).map(Number):target===undefined?[]:[target];
  const scores=[0,0];
  let player=0;
  const turn=()=>player?"C":"B";
  let pos=start,angle=0,commands=[],run,clock,deadline,active=false,over=false;
  const taken=new Set();
  const arrows={L:"↶",F:"↑",R:"↷"};
  const labels={L:"Quay trái",F:"Tiến 1 ô",R:"Quay phải"};
  root.innerHTML=`<section class="lab robot-lab">
    <div class="garden ${collect?"team":"route"}" style="--side:${size}">
      <div class="field">${Array.from({length:size*size},(_,i)=>{
        const art=i===goal?"finish":items[i];
        return `<div data-cell="${i}" class="${collect&&i===start?"origin":""}">${art?img(art,names[art]):""}</div>`;
      }).join("")}
      <div id="bot">${img("guidebot","Rô-bốt")}<span></span></div></div>
      <em>Hình ${figure}. ${task.label}</em>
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
    bot.style.transform=`translate(${pos%size*100}%,${Math.floor(pos/size)*100}%)`;
    bot.querySelector("span").style.transform=`rotate(${angle*90}deg)`;
    const time=collect?` · ${deadline?Math.max(0,Math.ceil((deadline-Date.now())/1000)):120} giây`:"";
    state.textContent=collect ? `${over?"Kết quả":"Lượt "+turn()} · B được ${scores[0]} · C được ${scores[1]}${time}` : `Hướng ${["lên","phải","xuống","trái"][((angle%4)+4)%4]}${targets.length?` · Đã nhặt ${taken.size}/${targets.length}`:""}${time}`;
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
  function result(){
    if(scores[0]===scores[1])return "Hai bạn hòa nhau. Cùng oẳn tù tì để chọn rô-bốt cho lượt sau.";
    return `Bạn ${scores[0]<scores[1]?"B":"C"} nhặt được ít đồ vật hơn và sẽ làm rô-bốt ở lượt sau.`;
  }
  function tick(){
    if(Date.now()>=deadline){
      over=true;
      halt();
      clearInterval(clock);
      finish("Hết 2 phút! "+result());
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
        const next=pos+[-size,1,size,-1][d];
        if(next<0||next>=size*size||Math.abs(next%size-pos%size)>1){
          if(collect)commands=[];
          halt();
          return notify(`Lệnh ${i+1} đưa rô-bốt ra ngoài sân. Hãy đổi hướng.`,"no");
        }
        pos=next;
        if(targets.includes(pos)&&!taken.has(pos)){
          taken.add(pos);
          $(`[data-cell="${pos}"] img`).hidden=true;
          if(collect){
            scores[player]++;
            if(taken.size<targets.length){
              const owner=turn();
              player=1-player;
              commands=[];
              halt();
              return notify(`A đã đưa đồ vật cho ${owner}. Đến lượt ${turn()} chỉ đường từ ô hiện tại.`,"yes");
            }
          }
        }
      }else angle+=action==="R"?1:-1;
      position();
      if((collect||pos===goal)&&taken.size===targets.length){
        over=true;
        clearInterval(clock);
        halt();
        return finish(collect?"Đã nhặt hết đồ vật! "+result():"Rô-bốt đã hoàn thành nhiệm vụ!");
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
    if(e.target.matches("input,textarea")||e.altKey||e.ctrlKey||e.metaKey)return;
    const cmd=({ArrowLeft:"L",ArrowUp:"F",ArrowRight:"R"})[e.key];
    if(cmd){e.preventDefault();append(cmd);}
  },{signal});
  signal.addEventListener("abort",()=>{ clearInterval(run); clearInterval(clock); });
  notify(collect?"Oẳn tù tì để chọn A làm rô-bốt. B đi trước, nhặt một đồ vật rồi đổi lượt. Hai bạn có 2 phút từ khi bấm Chạy.":"Chọn lệnh rồi nhấn Chạy. Mỗi lần chạy bắt đầu ở ô xuất phát.");
  update();
}
