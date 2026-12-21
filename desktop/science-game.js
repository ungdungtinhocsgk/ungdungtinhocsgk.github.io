import { planets, animals, missionCrew, missionEquipment, stageLabels } from "./science-content.js?v=4";
import { icon, character, part, rocket, planet, svg } from "./science-art.js";
import { connectScienceDrag } from "./science-drag.js?v=5";
import { startFlight } from "./science-flight.js";

const stage = document.querySelector("#science-stage");
const feedback = document.querySelector("#science-feedback");
const games = {crew:"Hệ Mặt Trời", water:"Vòng tuần hoàn nước", animals:"Vòng đời động vật"};
const names = ["Mercury","Venus","Earth","Mars","Jupiter","Saturn","Uranus","Neptune"];
const animalRows = { butterfly:0, ladybug:0, frog:100, chicken:50, salmon:50, turtle:100 };
let screen, pilot, species, selected, placed, pool, mistakes, flight, timer, hintTimer;
let sound = true;
let audio;
let awards = {};
try {
  awards = JSON.parse(localStorage.getItem("science-awards-v1")) || {};
} catch { /* Private browsing may limit storage. */ }

function tone(kind = "tap") {
  if (!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === "suspended") audio.resume();
  const notes = {tap:[520], yes:[659,988], no:[290,200], win:[523,659,784,1047]};
  notes[kind].forEach((hz,i) => {
    const start = audio.currentTime + i*.105;
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    oscillator.frequency.value = hz;
    volume.gain.setValueAtTime(.065,start);
    volume.gain.exponentialRampToValueAtTime(.0001,start+.24);
    oscillator.connect(volume).connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start+.25);
  });
}

function earn(id, stars) {
  awards[id] = Math.max(awards[id] || 0, stars);
  try { localStorage.setItem("science-awards-v1", JSON.stringify(awards)); } catch {}
  tone("win");
}

function hint(message = "", duration = 2300) {
  clearTimeout(hintTimer);
  feedback.textContent = message;
  if (duration) hintTimer = setTimeout(() => feedback.textContent = "", duration);
}

function control(action, title, glyph, pos = "") {
  return `<button class="round ${pos}" data-action="${action}" title="${title}" aria-label="${title}">${icon(glyph)}</button>`;
}
const back = action => control(action, "Quay lại", "back", "sw");
const home = () => control("home", "Về đoàn tàu", "grid", "nw");
const stars = count => `<span class="stars" aria-label="${count} trên 3 sao">${[1,2,3].map(i=>`<i class="${i<=count?"lit":""}">${icon("star")}</i>`).join("")}</span>`;
const clouds = '<div class="sky"><i></i><i></i><i></i><i></i></div>';
const spaceTitle = '<span class="neon">SPACE<br>MISSION</span>';

function windowArt(key) {
  if (key === "crew") return `${spaceTitle}${planet("mars")}${planet("saturn")}${icon("astronaut")}${planet("earth")}`;
  if (key === "water") return icon("truck");
  return `${icon("pupa")}${icon("larva")}${svg('<path d="M43 18Q74 16 85 48L74 43M85 48L89 37M52 83Q34 89 20 68L18 77M20 68L30 72" stroke="#fb604f" fill="none" stroke-width="4"/>')}`;
}

function train() {
  return `${clouds}<div class="hills"></div>
    <h1><span>Kids <b>Games</b></span> <span>Learning <b>Science</b></span></h1>
    <div class="track"></div>
    <div class="train">
      ${Object.entries(games).map(([key,title]) => `<button class="port ${key}" data-action="${key}" aria-label="${key==="crew"?"Space Mission · ":""}${title}">
        <span class="scene">${windowArt(key)}</span>${stars(awards[key] || 0)}<span class="caption">${title}</span></button>`).join("")}
      <div class="passengers">${Object.entries(games).map(([key,title],i)=>`<button data-action="${key}" aria-label="${title}" tabindex="-1">${icon(["astronaut","drop","adult"][i])}</button>`).join("")}</div>
    </div>
    <div class="toolbar nw">
      <a class="round" href="/#tin-hoc-lop-3" aria-label="Về thư mục Tin học lớp 3" title="Về thư mục Tin học lớp 3">${icon("exit")}</a>
      ${control("sound", sound ? "Tắt âm thanh":"Bật âm thanh",sound ? "sound":"mute")}
    </div>`;
}

function crew() {
  return `<h2>${spaceTitle}</h2><p class="prompt">Chọn nhân vật của em</p>${planet("earth")}
    <div class="characters">${Object.entries(missionCrew).map(([id,name])=>`<button data-crew="${id}" aria-label="${name}">${character(id)}</button>`).join("")}</div>${back("home")}`;
}

function phaseArt(id, index) {
  if (id === "butterfly") return icon(animals[id].stages[index].id);
  const extra = ["chicken","frog"].includes(id);
  return `<span class="photo ${extra?"extra":""}" style="background-position:${index*100/3}% ${animalRows[id]}%"></span>`;
}
function chooseAnimal() {
  return `${clouds}<h2>Vòng đời động vật</h2>
    <div class="choices">${Object.entries(animals).map(([id,animal])=>`<button data-animal="${id}">${phaseArt(id,3)}<span>${animal.name}</span></button>`).join("")}</div>${back("home")}`;
}
const water = [
  {id:"evaporation",name:"Bay hơi",detail:"Mặt Trời làm nước ở ao, hồ, biển nóng lên và bay hơi."},
  {id:"cloud",name:"Ngưng tụ",detail:"Hơi nước lên cao gặp lạnh, tạo thành các giọt nước nhỏ trong mây."},
  {id:"rain",name:"Mưa",detail:"Các giọt nước lớn dần và rơi xuống tạo thành mưa."},
  {id:"lake",name:"Tích tụ",detail:"Nước mưa chảy về sông, hồ và biển. Vòng tuần hoàn lại tiếp tục."}
];
const waterArt = [
  '<path d="M6 79Q17 72 34 79T67 79T95 79V96H6" fill="#2fbaf2"/><path d="M22 63Q12 57 22 35M51 60Q41 46 52 17M80 63Q70 53 80 35M41 21L52 14L58 24" stroke="#3a89bf" stroke-width="6" fill="none"/>',
  '<circle cx="63" cy="36" r="26" fill="#ffcd22"/>',
  '<path d="M32 70L23 89M54 70L45 89M76 70L67 89" stroke="#2ba1df" stroke-width="7"/>',
  '<path d="M2 61L31 18L56 52L73 28L97 61" fill="#73bf55"/><ellipse cx="50" cy="68" rx="48" ry="20" fill="#26b9ea"/><path d="M24 66H50M55 77H74" stroke="white" stroke-width="6"/>'
].map((shape,i)=>svg(shape+([1,2].includes(i)?'<path d="M24 62A17 17 0 0 1 24 28A24 24 0 0 1 70 33A15 15 0 1 1 76 62Z" fill="white" stroke="#6eafd2" stroke-width="4"/>':"")));

function pieces() {
  if (screen==="assembly") return missionEquipment;
  if (screen==="sort") return planets;
  if (screen==="water") return water;
  return animals[species].stages;
}

function picture(index, outline = false) {
  const item = pieces()[index];
  if (screen==="assembly") return part(item.id,outline);
  if (screen==="sort") return planet(item.id);
  if (screen==="water") return waterArt[index];
  return phaseArt(species,index);
}
function tile(index, classes = "") {
  const item = pieces()[index];
  if (placed.has(index)) return '<span></span>';
  return `<button data-piece data-item="${index}" aria-label="${item.name}" aria-pressed="false" class="${classes}">${picture(index)}</button>`;
}
function slot(index, classes = "", label = "") {
  const done = placed.has(index);
  return `<button data-slot="${index}" class="${classes}" aria-label="${pieces()[index].name}" ${done?"disabled":""}>
    ${picture(index,!done)}${label}</button>`;
}
function assembly() {
  return `${home()}<h2>Lắp ráp tên lửa</h2>
    <p class="prompt">Kéo từng bộ phận vào đúng đường viền</p>
    <div class="hangar">
      ${missionEquipment.map(({id},i)=>tile(i,"part "+id)).join("")}
      <div class="blueprint">${missionEquipment.map(({id},i)=>slot(i,"part "+id)).join("")}</div>
    </div>${back("crew")}`;
}

function cycle() {
  const wet = screen==="water";
  const list = pieces();
  const done = placed.size===4;
  const labels = wet ? list.map(item=>item.name) : stageLabels[species];
  const arrows = Array.from({length:4},(_,i)=>`<path transform="rotate(${90*i} 200 200)" d="M157 82Q200 67 243 82L232 66M243 82L222 88" stroke="#ef625d" stroke-width="7" fill="none"/>`).join("");
  const caption = wet ? "Vòng tuần hoàn nước" : `Vòng đời của ${animals[species].name.toLowerCase()}`;
  return `${clouds}<h2>${caption}</h2>
    <p class="prompt">${done?"Em đã ghép đúng! Hãy ghi các giai đoạn vào vở.":"Kéo hình vào đúng vị trí trong vòng tròn"}</p>
    ${done ? `<div class="prize">${icon(wet ? "drop" : "stickers")}${stars(Math.max(1,3-mistakes))}</div>` :
      `<div class="tray">${pool.map(i=>tile(i)).join("")}</div>`}
    <div class="cycle-map">${svg(arrows,"0 0 400 400")}
      ${list.map((item,i)=>slot(i,"phase",`<span>${labels[i]}</span>`)).join("")}
    </div>
    <div class="key">${list.map((item,i)=>`<button data-fact="${i}"><b>${labels[i]}</b>${wet?"":` · ${item.name}`}</button>`).join("")}</div>
    ${done && !wet && species==="butterfly" ? '<button class="pill" data-action="review">Trả lời câu hỏi</button>' : ""}
    ${control("home","Thoát","grid","sw")}
    ${wet ? "" : control("animals","Chọn loài động vật khác","next","se")}
    ${done?control(screen,"Chơi lại","again","nw"):""}`;
}

const coordinates = [[59,48,4],[37,45,7],[62,65,5.5],[32,66,5],[76,52,12],[24,29,10],[14,72,8],[67,22,9]];
function destination() {
  return `<div class="cockpit">
    <h2>Chọn hành tinh</h2>
    <div class="map">
    ${planets.map((_,i)=>`<i style="--orbit:${i}"></i>`).join("")}${planet("sun")}
    ${planets.map((item,i)=>{
      const [x,y,w] = coordinates[i];
      return `<button data-planet="${i}" style="left:${x}%;top:${y}%;width:${w}%" aria-label="${item.name}">${planet(item.id)}<span>${item.name}</span></button>`;
    }).join("")}</div>
    <div class="console">${back("assembly")}${character(pilot)}${control("observe","Quan sát và xếp các hành tinh","book")}</div>
    </div>${home()}`;
}

function observe() {
  return `<h2>Quan sát Hệ Mặt Trời</h2>
    <div class="atlas">${planets.map((item,i)=>`<button data-read="${i}">${planet(item.id)}${item.name}</button>`).join("")}</div>
    <p class="readout" aria-live="polite">Chọn một hành tinh để đọc thông tin.</p>
    ${back("destination")}<button class="pill" data-action="sort">Xếp các hành tinh</button>`;
}
function sort() {
  return `<h2>Xếp các hành tinh</h2><p class="prompt">Từ gần đến xa Mặt Trời</p>
    <div class="sorting">${planets.map((p,i)=>slot(i,"",`<span>${placed.has(i)?p.name:i+1}</span>`)).join("")}</div>
    <div class="sorting tray">${pool.map(i=>tile(i)).join("")}</div>
    ${back("destination")}${control("sort","Chơi lại","again","se")}`;
}
function reviewObservation() {
  const venus = screen === "arrival";
  const question = venus ? {
    text:"Kim tinh có đặc điểm gì?",
    options:["Lớn nhất Hệ Mặt Trời.", "Nóng nhất và rất sáng khi nhìn từ Trái Đất.", "Gần Mặt Trời nhất."],
    answer:1,
    clue:"Em hãy đọc lại phần giới thiệu về nhiệt độ của Kim tinh."
  } : {
    text:"Vòng đời của bướm diễn ra theo thứ tự nào?",
    options:["Trứng → sâu bướm → bướm", "Trứng → nhộng → sâu bướm → bướm", "Trứng → sâu bướm → nhộng → bướm"],
    answer:2,
    clue:"Hãy lần theo các mũi tên, bắt đầu từ những quả trứng."
  };
  const dialog = document.createElement("dialog");
  dialog.className = "review";
  dialog.setAttribute("aria-labelledby","question");
  dialog.innerHTML = `<p>Nhiệm vụ 3 · Kể lại điều em quan sát được</p>
    <h3 id="question">${question.text}</h3>
    ${question.options.map((option,i)=>`<button data-choice="${i}">${"ABC"[i]}. ${option}</button>`).join("")}
    <p role="status"></p><button class="pill">Quan sát tiếp</button>`;
  dialog.querySelector(".pill").onclick = () => dialog.close();
  dialog.addEventListener("close",()=>dialog.remove());
  const options = dialog.querySelectorAll("[data-choice]");
  options.forEach((button,i) => {
    button.onclick = () => {
      const correct = i === question.answer;
      button.dataset.correct = String(correct);
      button.disabled = true;
      dialog.querySelector("[role=status]").textContent = correct
        ? "Đúng rồi! Em hãy kể lại cho bạn cùng nghe."
        : question.clue;
      if (correct) {
        options.forEach(option => option.disabled = true);
        dialog.querySelector(".pill").focus();
        tone();
      }
    };
  });
  document.querySelector("#science-game").append(dialog);
  dialog.showModal();
}

function arrive({index,score,hits}) {
  const target = planets[index];
  earn("crew", score>=6 ? 3 : score>=3 ? 2 : 1);
  show("arrival", `<h2>Welcome to ${names[index]}</h2>
    ${planet(target.id)}${rocket()}
    <div class="notes"><h3>${target.name} · ★ ${score}</h3>
    <p>Hành tinh thứ ${index+1} tính từ Mặt Trời. ${target.detail}</p>
    <p>Em hãy ghi đặc điểm của ${target.name} vào vở.</p>
    ${index===1 ? '<button class="pill" data-action="review">Trả lời câu hỏi</button>' : ""}
    <button class="pill" data-action="destination">Chọn hành tinh khác</button></div>
    ${home()}${back("destination")}<span class="pilot">${character(pilot)}${missionCrew[pilot]} · ${hits} lần va chạm</span>`);
}
const views = {home:train, crew, assembly, destination, observe, sort, animals:chooseAnimal, life:cycle, water:cycle};
function show(next, html) {
  clearTimeout(timer);
  flight?.stop();
  flight = null;
  clearDrag();
  hint();
  screen = next;
  selected = null;
  placed = new Set();
  mistakes = 0;
  if (["life","water","sort"].includes(next)) {
    pool = pieces().map((_,i)=>i);
    for (let i=pool.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [pool[i],pool[j]] = [pool[j],pool[i]];
    }
  }
  stage.dataset.scene = next;
  stage.className = ["crew","assembly","destination","observe","sort","flight","arrival"].includes(next)?"space":"day";
  stage.innerHTML = html ?? views[next]();
  stage.focus({preventScroll:true});
}

function place(id, index) {
  const from = Number(id);
  if (placed.has(from)) return;
  const list = pieces();
  const interchangeable = screen==="assembly" && [0,2].includes(from) && [0,2].includes(index);
  // The shuttle is mounted in front of the tank. Their drop zones overlap.
  if (screen==="assembly" && from===1 && index===3) index=1;
  if (stage.querySelector(`[data-slot="${index}"]`)?.disabled) return;
  if (screen==="sort" && index!==placed.size) {
    hint(`Hãy đặt vào ô số ${placed.size+1} trước.`);
    return;
  }
  if (from!==index && !interchangeable) {
    mistakes++;
    hint("Chưa khớp, em thử lại nhé!");
    tone("no");
    return;
  }
  hint();
  tone("yes");
  selected = null;
  placed.add(from);
  const slot = stage.querySelector(`[data-slot="${index}"]`);
  slot.disabled = true;
  if (screen==="assembly") slot.innerHTML = picture(index);
  if (screen==="sort") slot.lastElementChild.textContent = list[index].name;
  stage.querySelector(`[data-piece][data-item="${from}"]`).replaceWith(document.createElement("span"));
  stage.querySelector("[data-piece][aria-pressed=true]")?.setAttribute("aria-pressed","false");
  if (placed.size===list.length) {
    if (screen==="assembly") {
      tone("win");
      timer = setTimeout(()=>show("destination"),850);
    } else if (screen==="sort") {
      hint("Chính xác! Em đã xếp đúng tám hành tinh.",0);
      tone("win");
    } else {
      earn(screen==="life"?"animals":"water", Math.max(1,3-mistakes));
      stage.innerHTML = cycle();
    }
  }
}
function tap(button) {
  const id = button.dataset.item;
  if (screen==="sort") return place(id,placed.size);
  selected = selected===id ? null : id;
  for (const piece of stage.querySelectorAll("[data-piece]")) {
    piece.setAttribute("aria-pressed",String(piece.dataset.item===selected));
  }
  if (selected!==null) stage.querySelector("[data-slot]:not(:disabled)")?.focus({preventScroll:true});
}

stage.addEventListener("click", event=>{
  const button = event.target.closest("button");
  if (!button || button.disabled) return;
  const {action,crew,planet,animal,slot,fact} = button.dataset;
  if (action==="sound") {
    sound = !sound;
    button.innerHTML = icon(sound?"sound":"mute");
    button.ariaLabel = button.title = sound?"Tắt âm thanh":"Bật âm thanh";
    tone();
    return;
  }
  if (button.dataset.read!==undefined) {
    const index = Number(button.dataset.read);
    stage.querySelector(".readout").textContent = `${planets[index].name} · Hành tinh thứ ${index+1} tính từ Mặt Trời. ${planets[index].detail}`;
    return;
  }
  if (action==="review") return reviewObservation();
  if (action==="pause") return flight.toggle();
  if (button.hasAttribute("data-piece")) return tap(button);
  if (slot!==undefined) {
    if (selected!==null) place(selected,Number(slot));
    else hint("Hãy chọn hình trước.");
    return;
  }
  if (fact!==undefined) return hint(pieces()[fact].detail,5500);
  if (button.hasAttribute("data-steer")) return;
  tone();
  if (crew) {
    pilot = crew;
    show("assembly");
  } else if (animal) {
    species = animal;
    show("life");
  } else if (planet!==undefined) {
    show("flight",home()+control("pause","Tạm dừng","pause","ne")+back("destination"));
    flight = startFlight(stage,Number(planet),{arrive,tone,control});
  } else if (views[action]) show(action);
});
document.addEventListener("keydown",e=>{
  if (document.querySelector("dialog.review[open]")) return;
  if (e.key==="Escape" && screen!=="home") {
    e.preventDefault();
    show("home");
  }
});
const clearDrag = connectScienceDrag(stage,{onDrop:place,onTap:tap});
show("home");
