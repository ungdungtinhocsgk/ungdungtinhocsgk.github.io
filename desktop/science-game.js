import { i as randomFromSeed, r as shuffle, t as newSeed } from "../_astro/rng.B6OwoS1n.js";
import { planets, animals, missionCrew, missionEquipment } from "./science-content.js?v=2";
import { connectScienceDrag } from "./science-drag.js";

const game = document.querySelector("#science-game");
const stage = document.querySelector("#science-stage");
const feedback = document.querySelector("#science-feedback");
const animalPicker = document.querySelector("#animal-picker");
const animalRows = { ladybug: 0, salmon: 50, turtle: 100, butterfly: 0, chicken: 50, frog: 100 };
const flightLabels = ["Sang trái", "Bay thẳng", "Sang phải"];
const arrows = ["←", "↑", "→"];

let topic = "solar";
let activity = "mission";
let animal = "butterfly";
let selected = 0;
let selectedPiece = null;
let pool = [];
let placed = new Set();
let misses = 0;
let mission = newMission();

function newMission() {
  return { phase: "crew", crew: null, destination: null, route: [], lane: 1, checkpoint: 0, stars: 0, collisions: 0 };
}

function items() {
  return topic === "solar" ? planets : animals[animal].stages;
}

function placementItems() {
  return activity === "mission" ? missionEquipment : items();
}

function arrangementInOrder() {
  return activity === "arrange" && topic === "solar";
}

function illustration(item) {
  if (item.icon) return `<span class="science-equipment"><i class="icon" data-icon="${item.icon}" aria-hidden="true"></i></span>`;
  if (topic === "solar") return `<span class="science-planet planet-${item.id}" aria-hidden="true"></span>`;
  const column = animals[animal].stages.indexOf(item) * 100 / 3;
  const additional = ["butterfly", "chicken", "frog"].includes(animal);
  return `<span class="science-phase-photo${additional ? " science-phase-photo--extra" : ""}" aria-hidden="true"
    style="--phase-column:${column}%;--animal-row:${animalRows[animal]}%"></span>`;
}

function tile(item, options = {}) {
  const { piece = false, pressed, action = "" } = options;
  return `<button class="science-tile" type="button" data-item="${item.id}"
    ${action ? `data-action="${action}"` : ""}
    ${piece ? "data-piece" : ""}
    ${pressed === undefined ? "" : `aria-pressed="${pressed}"`}>
    ${illustration(item)}
    <span>${item.name}${action === "destination" && item.id === "venus" ? " (Kim tinh)" : ""}</span>
  </button>`;
}

function fact(current, label) {
  return `<article class="science-fact" aria-live="polite">
    ${illustration(current)}
    <span>${label}</span>
    <h3>${current.name}${current.id === "venus" ? " (Kim tinh)" : ""}</h3>
    <p>${current.detail}</p>
  </article>`;
}

function renderExplore() {
  const cards = items();
  const label = topic === "solar" ? `Hành tinh thứ ${selected + 1} tính từ Mặt Trời` : `Giai đoạn ${selected + 1} · ${animals[animal].name}`;
  stage.innerHTML = `
    <div class="science-explore">
      <div class="science-observation">
        <h3>${topic === "solar" ? "Tám hành tinh" : "Các giai đoạn phát triển"}</h3>
        <p>Chọn một thẻ để xem thông tin.</p>
        <div class="science-tiles">${cards.map((item, index) => tile(item, { pressed: index === selected })).join("")}</div>
      </div>
      ${fact(cards[selected], label)}
    </div>`;
}

function slot(item, index, ordered) {
  const filled = placed.has(item.id);
  const active = ordered ? index === placed.size : !filled;
  const instruction = filled || !ordered ? item.name : active ? "Đặt thẻ ở đây" : "Đang chờ";
  return `<li class="science-slot-cell">
    <button type="button" class="science-slot" data-slot="${index}" data-current="${active}"
      data-filled="${filled}" ${filled ? "disabled" : ""}>
      <span class="science-slot-index">${index + 1}</span>
      ${filled && !ordered ? illustration(item) : ""}
      <span>${instruction}</span>
    </button>
  </li>`;
}

function assemblyPreview() {
  return `<div class="science-probe-display" aria-hidden="true">
    <div class="science-assembly-craft">
      <span class="science-probe"></span>
      ${missionEquipment.map(item => `<span class="science-part science-part-${item.id}" data-installed="${placed.has(item.id)}">${illustration(item)}</span>`).join("")}
    </div>
  </div>`;
}

function renderPlacement() {
  const cards = placementItems();
  const ordered = arrangementInOrder();
  const built = activity === "mission";
  const done = placed.size === cards.length;
  const heading = built ? "Lắp tàu khảo sát"
    : ordered ? "Xếp các hành tinh từ gần đến xa Mặt Trời"
      : `Ghép hình vòng đời ${animals[animal].name.toLowerCase()}`;
  const instruction = ordered
    ? "Kéo thẻ vào ô đang sáng hoặc bấm vào thẻ để đặt vào ô đó."
    : "Kéo mỗi thẻ vào ô tương ứng. Em cũng có thể bấm thẻ rồi bấm ô.";
  const afterDone = built
    ? '<button type="button" class="science-restart" data-action="destinations">Chọn hành tinh</button>'
    : '<button type="button" class="science-restart" data-action="restart">Chơi lại</button>';
  const result = built ? "Tàu đã có đủ thiết bị để khảo sát."
    : ordered ? "Em đã xếp đúng cả tám hành tinh."
      : "Em đã ghép đúng các giai đoạn. Hãy ghi thứ tự phát triển vào vở.";

  stage.innerHTML = `
    <div class="science-arrange${built ? " science-assembly" : ""}">
      <div class="science-round-heading"><h3>${heading}</h3><span>Đã xong ${placed.size}/${cards.length}</span></div>
      ${built ? assemblyPreview() : ""}
      ${done ? `<p class="science-result">${result} · ${misses} lần chọn sai.</p>${afterDone}` : `<p>${instruction}</p>`}
      <ol class="science-slots" aria-label="${built ? "Khe lắp thiết bị" : "Vị trí cần ghép"}">
        ${cards.map((item, index) => slot(item, index, ordered)).join("")}
      </ol>
      ${!done ? `<div class="science-tiles" aria-label="Thẻ chưa đặt">
        ${pool.filter(item => !placed.has(item.id)).map(item => tile(item, { piece: true, pressed: item.id === selectedPiece })).join("")}
      </div>` : ""}
    </div>`;
}

function drawMission() {
  if (mission.phase === "assembly") return renderPlacement();
  if (mission.phase === "crew") {
    stage.innerHTML = `<div class="science-arrange">
      <h3>Chọn người cùng khảo sát</h3>
      <p>Mở chuyến đi bằng cách chọn một nhân vật.</p>
      <div class="science-crew">
        ${missionCrew.map(person => `<button class="science-tile science-crew-card" type="button" data-crew="${person.id}">
          ${illustration(person)}<strong>${person.name}</strong><span>${person.role}</span>
        </button>`).join("")}
      </div>
    </div>`;
    return;
  }
  if (mission.phase === "destination") {
    stage.innerHTML = `<div class="science-arrange">
      <h3>Chọn hành tinh đến khảo sát</h3>
      <p>Nếu đang làm bài theo sách, em hãy chọn Kim tinh (Sao Kim).</p>
      <div class="science-tiles">${planets.map(planet => tile(planet, { action: "destination" })).join("")}</div>
    </div>`;
    return;
  }
  if (mission.phase === "flight") {
    renderFlight();
    return;
  }
  stage.innerHTML = `<div class="science-explore science-arrival">
    <div class="science-observation">
      <h3>Đã đến ${mission.destination.name}</h3>
      <p>Cùng ${mission.crew.name}, em đã thu ${mission.stars}/${mission.route.length} sao và gặp ${mission.collisions} vật cản.</p>
      <p>Quan sát hành tinh và ghi một đặc điểm em vừa học được vào vở.</p>
      <button type="button" class="science-restart" data-action="destinations">Chọn hành tinh khác</button>
      <button type="button" class="science-secondary" data-action="new-mission">Bắt đầu chuyến mới</button>
    </div>
    ${fact(mission.destination, "Kết quả khảo sát")}
  </div>`;
}

function renderFlight() {
  const leg = mission.route[mission.checkpoint];
  const scenery = ["Trái", "Giữa", "Phải"];
  stage.innerHTML = `<div class="science-arrange science-flight">
    <div class="science-round-heading"><h3>Bay đến ${mission.destination.name}</h3><span>Còn ${mission.route.length - mission.checkpoint} trạm · ${mission.stars} sao</span></div>
    <p>Bấm bên trái, giữa hoặc phải để đưa tàu tới trạm tiếp theo. Hãy thu sao và tránh vật cản.</p>
    <div class="science-flight-map" aria-label="Tuyến bay kế tiếp">
      ${scenery.map((name, lane) => {
        const delta = lane - mission.lane;
        const mark = lane === leg.star ? "star" : lane === leg.obstacle ? "obstacle" : "clear";
        const label = mark === "star" ? "Có sao" : mark === "obstacle" ? "Vật cản" : "Đường trống";
        return `<div class="science-flight-lane">
          <span>${name}</span>
          <button type="button" data-lane="${lane}" aria-label="${flightLabels[delta + 1] ?? name} · ${label}" ${Math.abs(delta) > 1 ? "disabled" : ""}>
            <i data-mark="${mark}" aria-hidden="true">${mark === "star" ? "★" : mark === "obstacle" ? "◆" : "·"}</i>
            ${label}
          </button>
          <div class="science-flight-position">
            ${lane === mission.lane ? '<span class="science-probe" aria-label="Tàu ở làn này" role="img"></span>' : ""}
          </div>
        </div>`;
      }).join("")}
    </div>
    <div class="science-flight-buttons" aria-label="Điều khiển">
      ${arrows.map((arrow, index) => {
        const lane = mission.lane + index - 1;
        return `<button type="button" data-lane="${lane}" ${lane < 0 || lane > 2 ? "disabled" : ""}>${arrow} ${flightLabels[index]}</button>`;
      }).join("")}
    </div>
  </div>`;
}

function startFlight(destination) {
  const random = randomFromSeed(newSeed());
  mission.destination = destination;
  mission.route = Array.from({ length: 6 }, () => {
    const star = Math.floor(random() * 3);
    const obstacle = (star + (random() < .5 ? 1 : 2)) % 3;
    return { star, obstacle };
  });
  mission.lane = 1;
  mission.checkpoint = 0;
  mission.stars = 0;
  mission.collisions = 0;
  mission.phase = "flight";
  feedback.textContent = "";
  drawMission();
  stage.querySelector(".science-flight-buttons [data-lane='1']")?.focus({ preventScroll: true });
}

function advanceFlight(lane) {
  if (mission.phase !== "flight" || Math.abs(lane - mission.lane) > 1 || lane < 0 || lane > 2) return;
  const leg = mission.route[mission.checkpoint];
  mission.lane = lane;
  if (lane === leg.star) mission.stars++;
  if (lane === leg.obstacle) mission.collisions++;
  mission.checkpoint++;
  const arrived = mission.checkpoint === mission.route.length;
  if (arrived) mission.phase = "arrival";
  drawMission();
  const message = lane === leg.star ? "Em nhặt được một sao." : lane === leg.obstacle ? "Tàu gặp vật cản." : "Em đã đi qua trạm an toàn.";
  feedback.textContent = arrived ? `${message} Tàu đã đến ${mission.destination.name}.` : message;
  stage.querySelector(arrived ? ".science-restart" : `.science-flight-buttons [data-lane="${lane}"]`)?.focus({ preventScroll: true });
}

function render() {
  game.dataset.topic = topic;
  game.querySelector("#science-topic-title").textContent = topic === "solar" ? "Hệ Mặt Trời" : "Vòng đời động vật";
  animalPicker.hidden = topic !== "life";
  for (const button of game.querySelectorAll("[data-topic-choice]")) {
    button.setAttribute("aria-pressed", String(button.dataset.topicChoice === topic));
  }
  for (const button of game.querySelectorAll("[data-activity]")) {
    button.hidden = button.dataset.activity === "mission" && topic !== "solar";
    button.setAttribute("aria-pressed", String(button.dataset.activity === activity));
  }
  if (activity === "explore") renderExplore();
  else if (activity === "mission") drawMission();
  else renderPlacement();
}

function resetBoard() {
  clearDrag();
  selected = 0;
  selectedPiece = null;
  placed = new Set();
  misses = 0;
  pool = shuffle(placementItems(), randomFromSeed(newSeed()));
  feedback.textContent = "";
  render();
}

function place(id, position) {
  const cards = placementItems();
  if (activity === "explore" || (activity === "mission" && mission.phase !== "assembly")) return;
  const card = cards.find(item => item.id === id);
  const destination = cards[position];
  if (!card || !destination || placed.has(card.id) || placed.has(destination.id)) return;
  if (arrangementInOrder() && position !== placed.size) {
    feedback.textContent = `Hãy điền ô số ${placed.size + 1} trước.`;
    return;
  }
  if (card !== destination) {
    misses++;
    feedback.textContent = `${card.name} chưa đúng ở ô số ${position + 1}. Em thử ô khác nhé.`;
    return;
  }

  placed.add(card.id);
  selectedPiece = null;
  renderPlacement();
  feedback.textContent = placed.size === cards.length
    ? `Hoàn thành ${placed.size}/${cards.length} thẻ.`
    : `${card.name} đã vào đúng vị trí.`;
  stage.querySelector(".science-tile, .science-restart")?.focus({ preventScroll: true });
}

function selectPiece(button) {
  if (arrangementInOrder()) {
    place(button.dataset.item, placed.size);
    return;
  }
  const same = selectedPiece === button.dataset.item;
  selectedPiece = same ? null : button.dataset.item;
  for (const tile of stage.querySelectorAll("[data-piece]")) {
    tile.setAttribute("aria-pressed", String(tile.dataset.item === selectedPiece));
  }
  feedback.textContent = same ? "Đã bỏ chọn thẻ." : `Đã chọn ${button.textContent.trim()}. Hãy bấm vào ô tương ứng.`;
  if (!same) stage.querySelector("[data-slot]:not(:disabled)")?.focus({ preventScroll: true });
}

game.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button || !game.contains(button)) return;

  if (button.dataset.topicChoice && button.dataset.topicChoice !== topic) {
    topic = button.dataset.topicChoice;
    activity = topic === "solar" ? "mission" : "arrange";
    mission = newMission();
    resetBoard();
  } else if (button.dataset.activity && button.dataset.activity !== activity) {
    activity = button.dataset.activity;
    mission = newMission();
    resetBoard();
  } else if (button.dataset.crew) {
    mission.crew = missionCrew.find(person => person.id === button.dataset.crew);
    mission.phase = "assembly";
    resetBoard();
    stage.querySelector("[data-piece]")?.focus({ preventScroll: true });
  } else if (button.dataset.action === "destinations") {
    mission.phase = "destination";
    feedback.textContent = "";
    drawMission();
    stage.querySelector("[data-action='destination']")?.focus({ preventScroll: true });
  } else if (button.dataset.action === "new-mission" || button.dataset.action === "restart") {
    mission = newMission();
    resetBoard();
    stage.querySelector(".science-tile")?.focus({ preventScroll: true });
  } else if (button.dataset.action === "destination") {
    startFlight(planets.find(planet => planet.id === button.dataset.item));
  } else if (button.dataset.lane !== undefined) {
    advanceFlight(Number(button.dataset.lane));
  } else if (button.dataset.slot !== undefined) {
    if (selectedPiece) place(selectedPiece, Number(button.dataset.slot));
    else feedback.textContent = "Chọn một thẻ trước, rồi bấm vào ô tương ứng.";
  } else if (button.hasAttribute("data-piece")) {
    selectPiece(button);
  } else if (button.dataset.item && activity === "explore") {
    selected = items().findIndex(item => item.id === button.dataset.item);
    renderExplore();
    stage.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
  }
});

game.addEventListener("keydown", event => {
  if (activity !== "mission" || mission.phase !== "flight") return;
  const direction = ["ArrowLeft", "ArrowUp", "ArrowRight"].indexOf(event.key);
  if (direction < 0) return;
  event.preventDefault();
  advanceFlight(mission.lane + direction - 1);
});

animalPicker.addEventListener("change", event => {
  animal = event.target.value;
  resetBoard();
});

const clearDrag = connectScienceDrag(stage, { onDrop: place, onTap: selectPiece });
resetBoard();
