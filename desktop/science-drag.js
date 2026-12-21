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
    pointer?.destination?.classList.remove("science-drop-hover");
    pointer = null;
  }

  function getSlot(event) {
    return stage.ownerDocument.elementFromPoint(event.clientX, event.clientY)?.closest("[data-slot]");
  }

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
      pointer = { tile, x: event.clientX, y: event.clientY };
      return true;
    },
    move(event) {
      if (!pointer) return;
      if (!pointer.ghost && distance(event) >= dragDistance) {
        const ghost = document.createElement("div");
        ghost.className = "science-drag-ghost " + pointer.tile.className;
        const { width, height } = pointer.tile.getBoundingClientRect();
        ghost.style.width = width + "px";
        ghost.style.height = height + "px";
        ghost.setAttribute("aria-hidden", "true");
        ghost.innerHTML = pointer.tile.innerHTML;
        stage.append(ghost);
        pointer.ghost = ghost;
      }
      if (!pointer.ghost) return;

      pointer.ghost.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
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
