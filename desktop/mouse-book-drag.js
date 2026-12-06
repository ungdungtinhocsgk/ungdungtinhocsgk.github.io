import { DragGesture } from "./vendor/use-gesture-drag-10.3.1.js";

export function bindMouseBookDrag(board, { start, move, end, cancel }) {
  let dragging = false;
  let pendingMove = null;
  let frame = 0;

  function stopFrame() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    pendingMove = null;
  }

  const gesture = new DragGesture(board, ({ event, first, last, canceled }) => {
    if (first) {
      dragging = start(event);
      return;
    }
    if (!dragging) return;

    if (last || canceled) {
      dragging = false;
      stopFrame();
      if (event.type === "pointerup" && !canceled) {
        move(event);
        end(event);
      } else {
        cancel();
      }
      return;
    }

    pendingMove = event;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const latest = pendingMove;
      pendingMove = null;
      if (dragging && latest) move(latest);
    });
  }, {
    threshold: 0,
    pointer: { buttons: 1, capture: true, keys: false },
    eventOptions: { passive: false },
  });

  return () => {
    stopFrame();
    gesture.destroy();
    if (dragging) {
      dragging = false;
      cancel();
    }
  };
}

export function drawMouseBookDrag(board, target, position, dragging, dropReady) {
  if (!board) return;
  const dragValue = String(dragging);
  if (board.dataset.dragging !== dragValue) board.dataset.dragging = dragValue;
  const drop = board.querySelector("[data-target]");
  if (!target?.dropRect || drop?.dataset.target !== target.id) return;

  const file = board.querySelector("[data-object]");
  file?.setAttribute("transform", "translate(" + (position.x - 16) + " " + (position.y - 20) + ")");
  const folder = drop.closest("[data-drop-state]");
  const dropState = dropReady ? "ready" : dragging ? "active" : "waiting";
  if (folder && folder.dataset.dropState !== dropState) folder.dataset.dropState = dropState;
}
