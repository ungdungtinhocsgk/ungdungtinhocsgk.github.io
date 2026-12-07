import { i as randomFromSeed, r as shuffle, t as newSeed } from "../_astro/rng.B6OwoS1n.js";
import { planets, animals } from "./science-content.js";

const game = document.querySelector("#science-game");
const stage = document.querySelector("#science-stage");
const feedback = document.querySelector("#science-feedback");
const animalPicker = document.querySelector("#animal-picker");
const animalRows = { ladybug: 0, salmon: 50, turtle: 100 };

let topic = "solar";
let activity = "explore";
let animal = "ladybug";
let selected = 0;
let pool = [];
let completed = 0;
let misses = 0;
let dragged = null;

function items() {
  return topic === "solar" ? planets : animals[animal].stages;
}

function illustration(item) {
  if (topic === "solar") {
    return `<span class="science-planet planet-${item.id}" aria-hidden="true"></span>`;
  }
  const column = animals[animal].stages.indexOf(item) * 100 / 3;
  return `<span class="science-phase-photo" aria-hidden="true"
    style="--phase-column:${column}%;--animal-row:${animalRows[animal]}%"></span>`;
}

function tile(item, index, sorting) {
  const picked = !sorting && index === selected;
  return `<button class="science-tile" type="button" data-item="${item.id}"
    ${sorting ? 'draggable="true"' : `aria-pressed="${picked}"`}>
    ${illustration(item)}
    <span>${item.name}</span>
  </button>`;
}

function renderExplore() {
  const cards = items();
  const current = cards[selected];
  const focusLabel = topic === "solar" ? `Hành tinh thứ ${selected + 1} tính từ Mặt Trời` : `Giai đoạn ${selected + 1} · ${animals[animal].name}`;
  stage.innerHTML = `
    <div class="science-explore">
      <div class="science-observation">
        <h3>${topic === "solar" ? "Tám hành tinh" : "Các giai đoạn phát triển"}</h3>
        <p>Chọn một thẻ để xem thông tin.</p>
        <div class="science-tiles">${cards.map((item, index) => tile(item, index, false)).join("")}</div>
      </div>
      <article class="science-fact" aria-live="polite">
        ${illustration(current)}
        <span>${focusLabel}</span>
        <h3>${current.name}</h3>
        <p>${current.detail}</p>
      </article>
    </div>`;
}

function slot(item, index) {
  const filled = index < completed;
  const active = index === completed;
  return `<li class="science-slot" data-slot="${index}" data-current="${active}">
    <span class="science-slot-index">${index + 1}</span>
    ${filled ? `<span>${item.name}</span>` : `<span>${active ? "Đặt thẻ ở đây" : "Đang chờ"}</span>`}
  </li>`;
}

function renderArrange() {
  const cards = items();
  const done = completed === cards.length;
  const remaining = pool.filter(item => cards.indexOf(item) >= completed);
  const heading = topic === "solar" ? "Xếp các hành tinh từ gần đến xa Mặt Trời" : `Xếp các giai đoạn của ${animals[animal].name.toLowerCase()}`;
  stage.innerHTML = `
    <div class="science-arrange">
      <div class="science-round-heading"><h3>${heading}</h3><span>Đã xong ${completed}/${cards.length}</span></div>
      ${done ? `<p class="science-result">Em đã xếp đúng tất cả các thẻ · ${misses} lần chọn sai.</p>
        <button type="button" class="science-restart" data-action="restart">Chơi lại</button>` :
        "<p>Kéo một thẻ vào ô đang sáng hoặc bấm vào thẻ để điền ô đó.</p>"}
      <ol class="science-slots" aria-label="Thứ tự cần điền">${cards.map(slot).join("")}</ol>
      ${!done ? `<div class="science-tiles" aria-label="Thẻ chưa xếp">${remaining.map((item, index) => tile(item, index, true)).join("")}</div>` : ""}
    </div>`;
}

function render() {
  game.dataset.topic = topic;
  game.querySelector("#science-topic-title").textContent = topic === "solar" ? "Hệ Mặt Trời" : "Vòng đời động vật";
  animalPicker.hidden = topic !== "life";
  for (const button of game.querySelectorAll("[data-topic-choice]")) {
    button.setAttribute("aria-pressed", String(button.dataset.topicChoice === topic));
  }
  for (const button of game.querySelectorAll("[data-activity]")) {
    button.setAttribute("aria-pressed", String(button.dataset.activity === activity));
  }
  if (activity === "explore") renderExplore();
  else renderArrange();
}

function resetBoard() {
  selected = 0;
  completed = 0;
  misses = 0;
  dragged = null;
  pool = activity === "arrange" ? shuffle(items(), randomFromSeed(newSeed())) : [];
  feedback.textContent = "";
  render();
}

function place(id, position) {
  const cards = items();
  if (activity !== "arrange" || completed >= cards.length) return;
  const card = cards.find(item => item.id === id);
  if (!card || cards.indexOf(card) < completed) return;
  if (position !== completed) {
    feedback.textContent = `Hãy điền ô số ${completed + 1} trước.`;
    return;
  }
  if (card !== cards[completed]) {
    misses++;
    feedback.textContent = `${card.name} chưa đúng ở ô số ${completed + 1}. Em thử thẻ khác nhé.`;
    return;
  }

  completed++;
  renderArrange();
  feedback.textContent = completed === cards.length
    ? `Hoàn thành ${completed}/${cards.length} thẻ.`
    : `${card.name} đúng ở ô số ${completed}. Tiếp theo là ô số ${completed + 1}.`;
  stage.querySelector(".science-tile, .science-restart")?.focus({ preventScroll: true });
}

game.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button || !game.contains(button)) return;
  if (button.dataset.topicChoice && button.dataset.topicChoice !== topic) {
    topic = button.dataset.topicChoice;
    resetBoard();
  } else if (button.dataset.activity && button.dataset.activity !== activity) {
    activity = button.dataset.activity;
    resetBoard();
  } else if (button.dataset.action === "restart") {
    resetBoard();
    stage.querySelector(".science-tile")?.focus({ preventScroll: true });
  } else if (button.dataset.item) {
    if (activity === "arrange") {
      place(button.dataset.item, completed);
    } else {
      selected = items().findIndex(item => item.id === button.dataset.item);
      renderExplore();
      stage.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
    }
  }
});

animalPicker.addEventListener("change", event => {
  animal = event.target.value;
  resetBoard();
});

stage.addEventListener("dragstart", event => {
  const tile = event.target.closest("[draggable=true][data-item]");
  if (!tile || activity !== "arrange") return;
  dragged = tile.dataset.item;
  event.dataTransfer.setData("text/plain", dragged);
  event.dataTransfer.effectAllowed = "move";
});

stage.addEventListener("dragover", event => {
  if (dragged === null || !event.target.closest("[data-slot]")) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
});

stage.addEventListener("drop", event => {
  const target = event.target.closest("[data-slot]");
  if (dragged === null || !target) return;
  event.preventDefault();
  place(dragged, Number(target.dataset.slot));
  dragged = null;
});

stage.addEventListener("dragend", () => { dragged = null; });

resetBoard();
