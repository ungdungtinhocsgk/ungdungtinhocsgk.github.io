import {picture,binIcon,house} from "./figures.js";
function shuffle(values){
  const copy=[...values];
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}
function quiz({root,img,task,notify,finish}){
  let index=0;
  function ask(){
    const [art,text,answer,b,c,reason]=task.questions[index];
    root.innerHTML=`<div class="question">
      <div class="steps">${task.questions.map((_,j)=>`<i class="${j<=index?"on":""}"></i>`).join("")}</div>
      ${picture(art)}
      <small>Câu ${index+1} / ${task.questions.length}</small>
      <h1>${text}</h1>
      <div class="options">${shuffle([answer,b,c]).map((opt,i)=>`<button><b>${"ABC"[i]}</b><span>${opt}</span></button>`).join("")}</div>
      <div class="explain"></div>
    </div>`;
    notify("Chọn câu trả lời em cho là đúng.");
    const explanation=root.querySelector(".explain");
    const options=root.querySelectorAll(".options button");
    for(const button of options)button.onclick=()=>{
      if(button.lastElementChild.textContent!==answer){
        button.className="wrong";
        button.disabled=true;
        notify("Chưa đúng. Em đọc lại tình huống và chọn lại nhé.","no");
        return;
      }
      options.forEach(el=>el.disabled=true);
      button.className="right";
      explanation.textContent=reason;
      if(index+1===task.questions.length) return finish("Em đã trả lời đúng tất cả các câu.");
      notify("Đúng rồi!","yes");
      const next=document.createElement("button");
      next.textContent="Câu tiếp theo →";
      next.className="primary";
      explanation.append(next);
      next.onclick=()=>{ index++; ask(); };
      next.focus({preventScroll:true});
    };
  }
  ask();
}

// Move a copy in viewport coordinates so the original grab point stays put.
export function dragCards(root,place,signal){
  let drag;
  function cancel(){
    if(!drag)return;
    drag.ghost?.remove();
    drag.card.classList.remove("moving");
    drag.target?.classList.remove("over");
    drag=null;
  }
  const targetAt=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-bin]");
  root.addEventListener("pointerdown",e=>{
    const card=e.target.closest("[data-card]");
    if(!card||!e.isPrimary||e.button!==0)return;
    card.setPointerCapture(e.pointerId);
    drag={card,id:e.pointerId,x:e.clientX,y:e.clientY,box:card.getBoundingClientRect()};
  });
  root.addEventListener("pointermove",e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const {x,y,box,card}=drag;
    if(!drag.ghost){
      if(Math.hypot(e.clientX-x,e.clientY-y)<5)return;
      const ghost=card.cloneNode(true);
      ghost.removeAttribute("data-card");
      ghost.setAttribute("aria-hidden","true");
      ghost.tabIndex=-1;
      ghost.className="piece floating";
      Object.assign(ghost.style,{width:box.width+"px",height:box.height+"px"});
      document.body.append(ghost);
      card.classList.add("moving");
      drag.ghost=ghost;
    }
    drag.ghost.style.transform=`translate3d(${box.x+e.clientX-x}px,${box.y+e.clientY-y}px,0)`;
    const target=targetAt(e);
    if(target===drag.target)return;
    drag.target?.classList.remove("over");
    target?.classList.add("over");
    drag.target=target;
  });
  root.addEventListener("pointerup",e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const {card,ghost,x,y}=drag;
    const moved=ghost||Math.hypot(e.clientX-x,e.clientY-y)>=5;
    cancel();
    if(!moved)return;
    card.addEventListener("click",e=>e.stopPropagation(),{once:true,capture:true,signal:AbortSignal.timeout(320)});
    const bin=targetAt(e);
    if(bin)place(card,bin);
  });
  root.addEventListener("pointercancel",cancel);
  root.addEventListener("lostpointercapture",cancel);
  window.addEventListener("blur",cancel,{signal});
  signal.addEventListener("abort",cancel);
}
export function practice(ctx){
  const {root,img,task,notify,finish,signal,n,i:exercise}=ctx;
  if(task.kind==="quiz")return quiz(ctx);
  const ordered=task.kind==="order";
  const animals=n===7&&exercise<2;
  const waste=n===15&&exercise===3;
  const houseSteps=n===14&&exercise===3;
  const pair=n===15&&exercise===0;
  const theme=animals?"animal-boxes":waste?"recycling":houseSteps?"house-steps":pair?"pairing":n===8?"tree-map":n===7?"produce":"";
  let selected=null,filled=0;
  const {items}=task;
  const bins=ordered?items.map((_,i)=>`Bước ${i+1}`):task.bins;
  root.innerHTML=`<div class="board ${theme} ${ordered?"ordered":""}">
    <div class="instructions"><h1>${task.prompt}</h1><b id="counter">0 / ${items.length}</b></div>
    ${n===8?'<div class="tree-root">Học tập</div>':""}
    <div class="pieces">${shuffle(items.map((_,i)=>i)).map(i=>`<button class="piece" data-card="${i}" aria-pressed="false">${houseSteps?"":img(items[i][0])}${items[i][1]}</button>`).join("")}</div>
    <div class="bins" style="--count:${bins.length}">${bins.map((text,i)=>`<button data-bin="${i}">${waste?binIcon(i):""}${houseSteps?house(i):""}<b>${text}</b><span class="placed"></span></button>`).join("")}</div></div>`;
  const tip=ordered?"Chọn các thẻ theo thứ tự hoặc kéo thẻ vào bước tương ứng.":"Kéo thẻ vào nhóm hoặc chọn thẻ rồi chọn nhóm.";
  notify(tip);
  function place(card,bin){
    if(bin.disabled||!card.isConnected)return;
    const id=Number(card.dataset.card);
    if(Number(bin.dataset.bin)!==(ordered?id:items[id][2])){
      notify(ordered?"Bước này chưa phù hợp. Hãy thử vị trí khác.":"Thẻ này thuộc nhóm khác. Em thử lại nhé.","no");
      return;
    }
    const item=items[id];
    selected?.setAttribute("aria-pressed","false");
    selected=null;
    bin.querySelector(".placed").insertAdjacentHTML("beforeend",`<span data-placed="${item[0]}">${houseSteps?"":img(item[0])}${item[1]}</span>`);
    if(ordered||pair)bin.disabled=true;
    card.replaceWith(document.createElement("span"));
    root.querySelector("#counter").textContent=`${++filled} / ${items.length}`;
    if(filled===items.length){
      root.querySelector(".pieces").hidden=true;
      if(animals){
        root.querySelector(".instructions h1").textContent="Tìm thẻ con voi.";
        notify("Nháy vào thẻ con voi trong hộp em vừa xếp.");
        const boxes=root.querySelector(".bins");
        for(const box of boxes.querySelectorAll("[data-bin]")){
          const container=document.createElement("div");
          container.className="open-box";
          container.append(...box.childNodes);
          box.replaceWith(container);
        }
        for(const el of boxes.querySelectorAll("[data-placed]")){
          const b=document.createElement("button");
          b.append(...el.childNodes);
          b.onclick=()=>{
            if(el.dataset.placed!=="elephant")return notify("Em hãy tìm lại thẻ con voi.","no");
            b.classList.add("right");
            boxes.querySelectorAll("button").forEach(item=>item.disabled=true);
            finish(exercise===0?"Đúng rồi! Voi sống trên cạn.":"Đúng rồi! Voi thuộc nhóm động vật sống trong rừng.");
          };
          el.replaceWith(b);
        }
        return;
      }
      return finish();
    }
    notify("Đúng rồi! "+tip,"yes");
  }
  root.onclick=e=>{
    const card=e.target.closest("[data-card]");
    const bin=e.target.closest("[data-bin]");
    if(card){
      if(ordered)return place(card,root.querySelector("[data-bin]:enabled"));
      selected?.setAttribute("aria-pressed","false");
      selected=selected===card?null:card;
      selected?.setAttribute("aria-pressed","true");
      notify(selected?"Chọn nhóm cho thẻ vừa chọn.":tip);
    }else if(bin && selected)place(selected,bin);
    else if(bin)notify("Hãy chọn một thẻ trước.");
  };
  dragCards(root,place,signal);
}
