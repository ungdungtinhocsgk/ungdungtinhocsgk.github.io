import { DragGesture } from "./vendor/use-gesture-drag-10.3.1.js";

export function bindMouseBookDrag(board, { start, move, end, cancel }) {
  const owner = board.ownerDocument.defaultView;
  let activePointer = null;
  let pendingMove = null;
  let frame = 0;

  function stopFrame() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    pendingMove = null;
  }

  function finish(event) {
    if (event.pointerId !== activePointer) return;
    activePointer = null;
    stopFrame();
    if (event.type === "pointerup") {
      end(event);
    } else {
      cancel();
    }
  }

  // Read the release before any gesture or pointer-capture cleanup can consume it.
  owner.addEventListener("pointerup", finish, true);
  owner.addEventListener("pointercancel", finish, true);
  const gesture = new DragGesture(board, ({ event, first, last, canceled }) => {
    if (first && start(event)) activePointer = event.pointerId;
    if (event.pointerId !== activePointer) return;
    if (last || canceled) {
      finish(event);
      return;
    }
    if (first) return;

    pendingMove = event;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const latest = pendingMove;
      pendingMove = null;
      if (activePointer !== null && latest) move(latest);
    });
  }, {
    threshold: 0,
    pointer: { buttons: 1, capture: true, keys: false },
    eventOptions: { passive: false },
  });

  return () => {
    owner.removeEventListener("pointerup", finish, true);
    owner.removeEventListener("pointercancel", finish, true);
    stopFrame();
    gesture.destroy();
    if (activePointer !== null) {
      activePointer = null;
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
