import { icon, planet, rocket } from "./science-art.js";
import { planets } from "./science-content.js?v=3";

// Positions are fractions of the playfield. Only transforms change on each frame.
export function startFlight(stage, index, {arrive,tone,control}) {
  const target = planets[index];
  const field = document.createElement("div");
  field.className = "flight-field";
  field.innerHTML = `<div class="dust"></div>
    <div class="distance" title="Khoảng cách còn lại">${planet(target.id)}<progress value="1" max="1" aria-label="Khoảng cách còn lại"></progress></div>
    <div class="hud">${icon("star")}<b>0</b><meter min="0" max="3" value="3" aria-label="Lá chắn"></meter></div>
    <span class="flight-help">Nháy bên trái hoặc bên phải tên lửa để lấy sao và tránh vật cản</span>
    ${rocket()}
    <button data-steer="-1" class="round" aria-label="Sang trái">${icon("left")}</button>
    <button data-steer="1" class="round" aria-label="Sang phải">${icon("left")}</button>`;
  stage.prepend(field);
  const ship = field.querySelector(".rocket");
  const dust = field.querySelector(".dust");
  const scoreText = field.querySelector(".hud b");
  const shield = field.querySelector("meter");
  const remaining = field.querySelector("progress");
  const pause = stage.querySelector("[data-action=pause]");
  const tip = field.querySelector(".flight-help");
  const events = new AbortController();
  const options = {signal:events.signal};
  const objects = [];
  let x=.5, goal=x, score=0, hits=0, elapsed=0, wave=0;
  let last, frame, paused=false;
  const duration=26;

  function steer(direction) {
    if (paused) return;
    goal = Math.max(.11, Math.min(.89,goal+direction*.13));
  }
  field.addEventListener("click",e=>{
    const arrow=e.target.closest("[data-steer]");
    if (arrow) return steer(Number(arrow.dataset.steer));
    const rect=field.getBoundingClientRect();
    steer((e.clientX-rect.left)/rect.width < x ? -1 : 1);
  },options);
  document.addEventListener("keydown",e=>{
    if (e.key==="ArrowRight" || e.key==="ArrowLeft") {
      e.preventDefault();
      steer(e.key==="ArrowLeft"?-1:1);
    }
    if (e.code==="Space" && !e.repeat && !e.target.closest("button")) {
      e.preventDefault();
      toggle();
    }
  },options);
  document.addEventListener("visibilitychange",()=>{
    if (document.hidden && !paused) toggle();
  },options);

  function toggle() {
    paused=!paused;
    pause.innerHTML=icon(paused?"play":"pause");
    pause.ariaLabel=pause.title=paused?"Tiếp tục":"Tạm dừng";
    if (paused) {
      cancelAnimationFrame(frame);
      tip.hidden=false;
      tip.textContent="Tạm dừng · Nhấn ▶ để tiếp tục";
    } else {
      tip.hidden=true;
      last=null;
      frame=requestAnimationFrame(tick);
    }
  }
  function spawn(type,at) {
    const node=document.createElement("i");
    node.className="falling "+type;
    node.innerHTML=icon(type);
    field.append(node);
    objects.push({type,node,at,y:-.09});
  }
  function tick(time) {
    const dt=last?Math.min((time-last)/1000,.08):0;
    last=time;
    elapsed+=dt;
    const w=field.clientWidth, h=field.clientHeight;
    if (elapsed>4) tip.hidden=true;
    if (wave<11 && elapsed>=wave*2+1) {
      const starX=wave === 0 ? .5 : .11 + .13 * Math.floor(Math.random()*7);
      spawn("star",starX);
      spawn(wave%3===2?"ufo":"rock",starX > .52 ? starX-.32 : starX+.32);
      wave++;
    }
    x+=(goal-x)*Math.min(1,dt*9);
    ship.style.transform=`translate3d(${x*w}px,${.8*h}px,0) translate(-50%,-50%) rotate(${(goal-x)*50}deg)`;
    dust.style.transform=`translateY(${(elapsed*65)%280}px)`;
    remaining.value=1-elapsed/duration;
    for(let i=objects.length-1;i>=0;i--) {
      const obj=objects[i];
      obj.y+=dt*.25;
      const xx=obj.at+(obj.type === "ufo" ? .06*Math.sin(elapsed*2) : 0);
      obj.node.style.transform=`translate3d(${xx*w}px,${obj.y*h}px,0) translate(-50%,-50%) rotate(${obj.type==="rock"?elapsed*66:0}deg)`;
      const collided=Math.abs(x-xx)*w < ship.offsetWidth*.4+obj.node.offsetWidth*.48 &&
        Math.abs(obj.y-.8)*h < ship.offsetHeight*.4+obj.node.offsetHeight*.45;
      if (collided) {
        if(obj.type==="star") {
          scoreText.textContent=++score;
          scoreText.animate([{scale:"1.65"},{scale:"1"}],{duration:350});
          tone("yes");
        } else {
          hits++;
          shield.value=Math.max(0,shield.value-1);
          if (!shield.value) {
            goal=.5;
            shield.value=3;
          }
          tone("no");
          ship.animate([{filter:"drop-shadow(0 0 20px red)",opacity:.2},{opacity:1}],{duration:190,iterations:3});
        }
      }
      if (collided || obj.y>1.1) {
        obj.node.remove();
        objects.splice(i,1);
      }
    }
    if (elapsed>=duration) return arrive({index,score,hits});
    frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
  return {toggle,stop(){cancelAnimationFrame(frame);events.abort();}};
}
