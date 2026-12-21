const courses={
  Capitals:["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"],
  Numbers:["1","2","3","4","5","6","7","8","9","0"],
  "Small Letters":[..."abcdefghijklmnopqrstuvwxyz"],
  Colours:["red","blue","green","yellow","orange","pink","purple","black"],
  Words:["cat","dog","fish","book","flower","ball","tree","sun"],
  "NumericKeys-Qwerty":["! @ # $ % ^ & * ( )","1! 2@ 3# 4$ 5%","6^ 7& 8* 9( 0)","(10) + 5 = 15"]
};
const numbers="1234567890-=",symbols="!@#$%^&*()_+";
const rows=[["`",...numbers,"←"],["Tab",..."qwertyuiop","[","]","\\"],["Caps",..."asdfghjkl;","'","Enter"],["Shift",..."zxcvbnm,./","Shift"],["Ctrl","Alt"," ","Alt","Ctrl"]];
const fingerKeys=["1qaz","2wsx","3edc","45rtfgvb"," ","67yuhjnm","8ik,","9ol.","0p;/-="];
function hand(right,active){
  return `<svg viewBox="0 0 110 114" aria-hidden="true"><g transform="${right?"translate(110 0) scale(-1 1)":""}" fill="#ffbd91" stroke="#76453a" stroke-width="1.4">
  <path d="M10 56H77V72L92 58 100 69 67 108H30Q10 91 10 56"/>
  ${[34,14,6,15,55].map((y,i)=>`<rect x="${11+i*17}" y="${y}" width="15" rx="8" height="${i===4?38:73-y}" transform="${i===4?"rotate(33 88 75)":""}" fill="${active.includes(right?8-i:i)?"#acff43":"#ffbd91"}"/>`).join("")}</g></svg>`;
}
export function typing({root,signal,img,notify,finish}){
  let course,lesson,cursor,hits,errors,streak,started,shift,ended,physicalShift;
  const $=s=>root.querySelector(s);
  function home(){
    course=null;
    root.innerHTML=`<div class="tutor welcome"><h2>Kiran’s Typing Tutor</h2><p>Bài 12B · Chọn cách luyện gõ</p>
      <div><button data-mode="Capitals">${img("cat")}Kids Typing</button><button data-mode="NumericKeys-Qwerty">${img("keys")}Typing Practice</button></div>
      <a href="/#tin-hoc-lop-4">Exit</a></div>`;
    root.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>start(b.dataset.mode));
    notify();
  }
  function start(key,n=0){
    course=key;lesson=n;cursor=hits=errors=streak=started=0;ended=shift=physicalShift=false;
    const numeric=key==="NumericKeys-Qwerty";
    root.innerHTML=`<div class="tutor typing-area"><div class="leftbar"><h2>${numeric?"Typing Practice":"Kids Typing"}</h2>
      <label>Course<select aria-label="Course">${Object.keys(courses).filter(c=>(c===key||!numeric&&c!=="NumericKeys-Qwerty")).map(c=>`<option ${c===key?"selected":""}>${c}</option>`).join("")}</select></label>
      ${numeric?`<label>Lessons<select aria-label="Lessons">${courses[key].map((_,i)=>`<option value="${i}" ${n===i?"selected":""}>${31+i}</option>`).join("")}</select></label>`:""}
      <button data-close>Close</button><div class="lh"></div></div>
      <div class="tmain"><div class="clue"></div><div class="sample"></div><div class="entered"></div>
      <div class="keyboard">${rows.map((row,j)=>`<div>${row.map((k,i)=>`<button data-key="${k}" class="${k===" "?"space":k.length>1?"long":""}" ${k==="Shift"?'data-side="'+(i?"Right":"Left")+'"':""}>${j===0&&i>0&&i<=12?symbols[i-1]+" ":""}${k===" "?"Dấu cách":k.length===1?k.toUpperCase():k}</button>`).join("")}</div>`).join("")}</div></div>
      <div class="rightbar"><div class="stats"></div><div class="rh"></div></div></div>
      <dialog><h2></h2><p></p><button class="primary">OK</button></dialog>`;
    $("select").onchange=e=>start(e.target.value);
    if(numeric)$("[aria-label=Lessons]").onchange=e=>start(key,+e.target.value);
    $("[data-close]").onclick=home;
    $(".keyboard").onclick=e=>{
      const b=e.target.closest("[data-key]");
      if(!b||ended)return;
      let k=b.dataset.key;
      if(k==="Shift"){shift=shift===b.dataset.side?false:b.dataset.side;return draw()}
      if(k.length!==1)return;
      if(shift)k=numbers.includes(k)?symbols[numbers.indexOf(k)]:k.toUpperCase();
      shift=false;type(k);
    };
    $("dialog button").onclick=()=>{ $("dialog").close();if(ended)start(course,numeric?(lesson+1)%courses[key].length:0) };
    notify(key==="Capitals"||numeric?"Giữ Shift bên tay đối diện khi gõ chữ hoa hoặc kí tự trên. Trên màn hình, chạm Shift rồi chạm phím.":"Gõ lần lượt các kí tự trong ô trắng.");
    draw();
  }
  function sample(){return courses[course][lesson]}
  function draw(wrong=""){
    const target=sample(),ch=target[cursor]||"",base=ch&&symbols.includes(ch)?numbers[symbols.indexOf(ch)]:ch.toLowerCase();
    const digit=course==="NumericKeys-Qwerty";
    const finger=ch?fingerKeys.findIndex(group=>group.includes(base)):-1;
    const side=ch!==base?(finger<4?"Right":"Left"):"";
    const active=[finger,...side?[side==="Right"?8:0]:[]];
    $(".lh").innerHTML=hand(false,active);
    $(".rh").innerHTML=hand(true,active);
    $(".clue").innerHTML=course==="Words"?(target==="sun"?"☀️":img(target)):course==="Colours"?`<i style="background:${target}"></i>`:digit?"Bài "+(31+lesson):target;
    $(".sample").innerHTML=[...target].map((k,i)=>`<span class="${i===cursor?"now":i<cursor?"done":""}">${k===" "?"␣":k}</span>`).join("");
    $(".entered").textContent=target.slice(0,cursor);
    if(wrong){const error=document.createElement("b");error.textContent=wrong===" "?"␣":wrong;$(".entered").append(error)}
    root.querySelectorAll("[data-key]").forEach(b=>{
      const k=b.dataset.key;
      b.classList.toggle("lit",k===base||!!side&&b.dataset.side===side);
      b.classList.toggle("held",!!(shift||physicalShift)&&b.dataset.side===(shift||physicalShift));
      b.disabled=ended||k.length!==1&&k!=="Shift";
    });
    stats();
  }
  function stats(){
    const elapsed=started?(Date.now()-started)/1000:0;
    const speed=elapsed>=1?Math.round(hits*60/elapsed):0;
    $(".stats").innerHTML=[["Bài",course==="NumericKeys-Qwerty"?31+lesson:(lesson+1)+"/"+courses[course].length],["Chính xác",hits+errors?Math.round(hits*100/(hits+errors))+"%":"–"],["Thời gian",Math.floor(elapsed)+" s"],["Từ/phút",Math.round(speed/5)],["Phím/phút",speed]].map(([k,v])=>`<span>${k}<b>${v}</b></span>`).join("");
  }
  function message(title,body){
    $("dialog h2").textContent=title;$("dialog p").textContent=body;
    $("dialog").showModal();
  }
  function type(k){
    if(ended)return;
    if(!started)started=Date.now();
    const expected=sample()[cursor];
    if(k!==expected){
      errors++;streak++;draw(k);
      notify(/[A-Z]/.test(expected)?"Hãy giữ Shift khi gõ chữ hoa.":"Chưa đúng. Hãy nhìn phím màu xanh và thử lại.","no");
      if(streak>=3){streak=0;message("Em thử lại nhé!","Hãy gõ chậm và chính xác. Nhấn Enter hoặc OK để tiếp tục.")}
      return;
    }
    hits++;cursor++;streak=0;
    notify("Đúng rồi! Hãy tiếp tục gõ phím màu xanh.","yes");
    if(cursor===sample().length){
      if(course!=="NumericKeys-Qwerty"&&lesson+1<courses[course].length){lesson++;cursor=0}
      else{
        ended=true;draw();
        finish("Em đã hoàn thành "+course+". Chọn Close để đổi bài.");
        return message("Hoàn thành!","Em gõ đúng "+hits+" phím, sai "+errors+" lần. Nhấn OK để luyện tiếp.");
      }
    }
    draw();
  }
  document.addEventListener("keydown",e=>{
    if(!course||ended||$("dialog").open||e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.key==="Tab")return;
    if(e.key==="Shift"){physicalShift=e.code==="ShiftLeft"?"Left":"Right";draw();return}
    if(e.key.length!==1||e.key===" "&&e.target.matches("button:not([data-key])"))return;
    e.preventDefault();
    if(e.code.startsWith("Numpad"))return notify("Hãy dùng các phím số ở hàng trên.","no");
    if(/[A-Z]/.test(sample()[cursor])&&!e.shiftKey)return type(e.key.toLowerCase());
    type(e.shiftKey&&/^[a-z]$/.test(e.key)?e.key.toUpperCase():e.key);
  },{signal});
  document.addEventListener("keyup",e=>{if(course&&e.key==="Shift"&&!ended){physicalShift=false;draw()}},{signal});
  const timer=setInterval(()=>{if(course&&started&&!ended)stats()},500);
  signal.addEventListener("abort",()=>clearInterval(timer));
  home();
}
