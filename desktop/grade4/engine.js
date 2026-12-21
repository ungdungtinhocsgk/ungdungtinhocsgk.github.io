import {sprite,backdrop} from "./stage-art.js";
import {meets} from "./programs.js";

const clamp=(n,a,b)=>Math.min(b,Math.max(n,a));
const svgNS="http://www.w3.org/2000/svg";
function tween(ms,fn,signal){
  return new Promise(resolve=>{
    const t0=performance.now();
    function tick(t){
      if(signal.aborted)return resolve();
      const p=clamp((t-t0)/ms,0,1);
      fn(p);
      if(p===1)resolve();else requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}
function sound(audio,kind){
  if(!audio)return;
  const t=audio.currentTime;
  const osc=audio.createOscillator(),volume=audio.createGain();
  const dog=kind==="bark";
  osc.type=dog?"triangle":"sine";
  osc.frequency.setValueAtTime(dog?250:620,t);
  osc.frequency.exponentialRampToValueAtTime(dog?510:1260,t+.055);
  osc.frequency.exponentialRampToValueAtTime(dog?132:880,t+.19);
  volume.gain.setValueAtTime(.16,t);
  volume.gain.exponentialRampToValueAtTime(.001,t+.24);
  osc.connect(volume).connect(audio.destination);
  osc.start();osc.stop(t+.25);
}

export function scene(stage,project,mode){
  stage.innerHTML=backdrop(project.scene)+'<svg class="ink" viewBox="0 0 480 360"></svg>';
  const ink=stage.querySelector(".ink");
  const actors=project.cast.map(({type,script},i)=>{
    const el=document.createElement("div");
    el.className="actor";
    el.innerHTML=sprite(type);
    stage.append(el);
    const start=({TamGiac:[169,125],ChuNhat:[160,119],BacThang:[174,80],Robot:[190,125],"Robot 2":[190,125],Trochoi:[240,180]})[mode]||[140+i*89%292,208+i*60%112];
    const a={type,el,script,x:start[0],y:start[1],angle:0,lines:[],color:"#334fb9",index:i};
    paint(a);
    return a;
  });
  function paint(a){
    a.el.style.left=a.x/4.8+"%";
    a.el.style.top=a.y/3.6+"%";
    a.el.style.transform="translate(-50%,-50%) "+(a.flip?"scaleX("+(a.reverse?-1:1)+")":"rotate("+a.angle+"deg)");
  }
  return {actors,paint,ink};
}
function collectStars(stage,a,paint,signal,audio,notify,finish,stop){
  const spots=[[360,180],[360,75],[120,75],[120,270],[360,270]];
  let index=0;
  const star=document.createElement("span");
  star.className="treasure";
  star.textContent="★";
  stage.append(star);
  function place(){
    const [x,y]=spots[index];
    star.style.left=x/4.8+"%";star.style.top=y/3.6+"%";
    notify("Đã nhặt "+index+"/5 sao. Dùng phím mũi tên hoặc chạm vào sân khấu.");
  }
  function go(x,y){
    a.x=clamp(x,29,451);a.y=clamp(y,29,331);paint(a);
    if(Math.hypot(a.x-spots[index][0],a.y-spots[index][1])<28){
      sound(audio,"drop");
      if(++index===spots.length){star.remove();stop();return finish("Em đã nhặt đủ 5 sao!")}
      place();
    }
  }
  place();
  signal.addEventListener("abort",()=>star.remove(),{once:true});
  document.addEventListener("keydown",e=>{
    const step=({ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]})[e.key];
    if(step){e.preventDefault();go(a.x+step[0],a.y+step[1])}
  },{signal});
  stage.addEventListener("pointerdown",e=>{
    const r=stage.getBoundingClientRect();
    go(480*(e.clientX-r.left)/r.width,360*(e.clientY-r.top)/r.height);
  },{signal});
}

export async function run(ctx){
  const {stage,project,mode,signal,audio,finish,notify,highlight,stop}=ctx;
  const {actors,ink,paint}=scene(stage,project,mode);
  const active=actors.filter(a=>a.script[0]?.[0]==="flag");
  if(!active.length){stop();return notify("Thêm nhân vật và bắt đầu bằng khối Sự kiện có cờ xanh.","no")}
  if(mode==="Trochoi"&&active[0].script.some(([op])=>op==="chase")){
    return collectStars(stage,active[0],paint,signal,audio,notify,finish,stop);
  }
  // Draw the butterfly above the dog's nose when their coordinates coincide.
  if(mode==="DuoiBat"){
    const insect=actors.find(a=>a.type==="butterfly");
    insect?.el.classList.add("flying");
  }
  const randomPoint=()=>[25+Math.random()*430,32+Math.random()*296];
  const landing=[95+Math.random()*290,66+Math.random()*215];
  const target=actors.find(a=>a.type==="butterfly");
  const fish=active.filter(a=>["blue","fish"].includes(a.type));
  function destination(a){
    if(a===target)return landing;
    if(fish.length<2||!fish.includes(a))return randomPoint();
    const col=fish.indexOf(a)%3,row=Math.floor(fish.indexOf(a)/3);
    return [50+col*150+Math.random()*88,48+row*156+Math.random()*(fish.length>3?83:240)];
  }
  async function execute(a){
    for(const [i,[op,n]] of a.script.entries()){
      if(signal.aborted)return;
      highlight(a.index,i);
      let ms=140,animate=()=>{};
      const {x,y,angle}=a;
      if(["move","random","glide","follow"].includes(op)){
        const rad=angle*Math.PI/180;
        const follow=target?.script.some(([k])=>["glide","random"].includes(k))?landing:[target?.x??x,target?.y??y];
        const [u,v]=op==="move"?[x+n*Math.cos(rad),y+n*Math.sin(rad)]:op==="follow"?follow:destination(a);
        const path=document.createElementNS(svgNS,"path");
        if(a.pen){
          path.setAttribute("stroke",a.color);
          path.setAttribute("stroke-width",3);
          ink.append(path);a.lines.push([x,y,u,v]);
        }
        ms=op==="glide"?Math.max(100,n*1000):op==="move"?340:op==="follow"?1050:590;
        a.reverse=u<x;
        animate=p=>{
          a.x=x+(u-x)*p;a.y=y+(v-y)*p;
          if(a.pen)path.setAttribute("d",`M${x} ${y}L${a.x} ${a.y}`);
          paint(a);
        };
      }else if(op==="right"||op==="left"){
        ms=220;animate=p=>{a.angle=angle+p*n*(op==="right"?1:-1);paint(a)};
      }else if(op==="wait")ms=Math.max(1,n*1000);
      else if(op==="down"||op==="up")a.pen=op==="down";
      else if(op==="color")a.color="#1e61c3";
      else if(op==="clear"){ink.replaceChildren();actors.forEach(s=>s.lines=[])}
      else if(op==="flip"){a.flip=true;paint(a)}
      else if(op==="bounce"){
        if(x<=35||x>=445){a.angle=180-angle;a.reverse=!a.reverse}
        if(y<=32||y>=328)a.angle=-a.angle;
        a.x=clamp(x,36,444);a.y=clamp(y,33,327);paint(a);
      }else if(op==="say"){
        const bubble=document.createElement("span");
        bubble.className="bubble";bubble.textContent="Xin chào các bạn!";
        bubble.style.left=clamp(a.x/4.8,21,79)+"%";bubble.style.top=clamp(a.y/3.6-20,2,82)+"%";
        stage.append(bubble);
      }else if(op==="bark"||op==="drop"){sound(audio,op);ms=300}
      await tween(ms,animate,signal);
    }
  }
  await Promise.all(active.map(execute));
  if(signal.aborted)return;
  stop();
  if(meets(mode,project,actors))finish("Chương trình đã chạy đúng yêu cầu. Em có thể lưu lại trong Tập tin.");
  else notify("Chưa đúng yêu cầu. Xem Mẫu để đối chiếu nhân vật, phông nền và các khối lệnh.","no");
}
