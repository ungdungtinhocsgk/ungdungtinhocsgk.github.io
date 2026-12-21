import { bindMouseBookDrag } from "./mouse-book-drag.js?v=2";

const dragDistance = 6;

export function connectScienceDrag(stage, { onDrop, onTap }) {
  // A touch drag can suppress the next synthesized click. Handle single taps
  // on controls at touchend and cancel the browser's duplicate mouse events.
  let tap = null;
  stage.addEventListener("touchstart", event => {
    const button = event.target.closest("button:not([data-piece])");
    tap = button && event.touches.length === 1 ? { button, start:event.touches[0] } : null;
  }, {passive:true});
  stage.addEventListener("touchcancel", () => { tap = null; });
  stage.addEventListener("touchend", event => {
    const current = tap;
    tap = null;
    if (!current || event.touches.length || !event.cancelable) return;
    const end = event.changedTouches[0];
    const {button,start} = current;
    if (Math.hypot(end.clientX-start.clientX, end.clientY-start.clientY) > 14) return;
    if (!stage.contains(button)) return;
    event.preventDefault();
    button.click();
  }, {passive:false});

  let pointer = null;
  let handledPress = null;

  function clear() {
    pointer?.ghost?.remove();
    pointer?.tile.classList.remove("science-dragging");
    pointer?.destination?.classList.remove("science-drop-hover");
    pointer = null;
  }

  function slotAt(x, y) {
    const slot = stage.ownerDocument.elementFromPoint(x, y)?.closest("[data-slot]");
    return slot && stage.contains(slot) ? slot : null;
  }

  function getSlot({ clientX, clientY }) {
    const { tile, dx, dy, width, height } = pointer;
    const underPointer = slotAt(clientX, clientY);
    const centerX = clientX - dx + width / 2;
    const centerY = clientY - dy + height / 2;

    // The wings, boosters and fuel tank overlap. Resolve the matching outline
    // even if another button covers it, using the same test for hover and drop.
    if (tile.classList.contains("part")) {
      const shuttle = tile.classList.contains("shuttle");
      const selector = shuttle ? ".shuttle" : tile.classList.contains("tank") ? ".tank" : ".left, .right";
      for (const slot of stage.querySelectorAll(".blueprint [data-slot]:enabled")) {
        if (!slot.matches(selector)) continue;
        const rect = slot.getBoundingClientRect();
        const inside = (x, y, margin) =>
          x >= rect.left - margin && x <= rect.right + margin &&
          y >= rect.top - margin && y <= rect.bottom + margin;
        // A wing can be held over a booster. Require the shuttle body to
        // align with the middle in that case, not just its wide bounding box.
        if (shuttle && underPointer?.matches(".left, .right")) {
          if (Math.abs(centerX - (rect.left + rect.width / 2)) > rect.width / 4) continue;
        }
        if (inside(clientX, clientY, 0) || inside(centerX, centerY, 5)) return slot;
      }
      return underPointer;
    }
    return underPointer || slotAt(centerX, centerY);
  }

  function createGhost() {
    // Only clone the illustration. The original button's classes position it
    // in the hangar or tray and must never offset the floating copy.
    const { tile, width, height } = pointer;
    const ghost = document.createElement("div");
    ghost.className = "science-drag-ghost";
    ghost.style.width = width + "px";
    ghost.style.height = height + "px";
    ghost.setAttribute("aria-hidden", "true");
    ghost.append(tile.firstElementChild.cloneNode(true));
    stage.append(ghost);
    tile.classList.add("science-dragging");
    pointer.ghost = ghost;
  }

  window.addEventListener("blur", clear);
  window.addEventListener("resize", clear);

  function distance(event) {
    return Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y);
  }

  stage.addEventListener("click", event => {
    if (!handledPress || !event.detail || performance.now() - handledPress.time > 350) return;
    if (event.target.closest("[data-piece]") !== handledPress.tile) return;
    handledPress = null;
    event.stopPropagation();
    event.preventDefault();
  }, true);

  bindMouseBookDrag(stage, {
    start(event) {
      const tile = event.target.closest("[data-piece]");
      if (!tile) return false;
      handledPress = null;
      const { left, top, width, height } = tile.firstElementChild.getBoundingClientRect();
      const { clientX: x, clientY: y } = event;
      pointer = { tile, x, y, width, height, dx: x - left, dy: y - top };
      return true;
    },
    move(event) {
      if (!pointer) return;
      if (!pointer.ghost) {
        if (distance(event) < dragDistance) return;
        createGhost();
      }
      const x = event.clientX - pointer.dx;
      const y = event.clientY - pointer.dy;
      pointer.ghost.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      const destination = getSlot(event);
      if (destination === pointer.destination) return;
      pointer.destination?.classList.remove("science-drop-hover");
      destination?.classList.add("science-drop-hover");
      pointer.destination = destination;
    },
    end(event) {
      if (!pointer) return;
      const { tile } = pointer;
      const moved = Boolean(pointer.ghost) || distance(event) >= dragDistance;
      const destination = moved ? getSlot(event) : null;
      clear();
      if (moved || event.pointerType === "touch") {
        handledPress = { tile, time: performance.now() };
      }
      if (destination) {
        onDrop(tile.dataset.item, Number(destination.dataset.slot));
      } else if (!moved && event.pointerType === "touch") {
        onTap(tile);
      }
    },
    cancel: clear,
  });

  return clear;
}
