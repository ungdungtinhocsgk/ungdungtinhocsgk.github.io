const desktopId = "man-hinh";
const defaultFolder = "tin-hoc-lop-3";
const folders = {
  "tin-hoc-lop-3": {
    title: "Tin học lớp 3",
    description: "Các bài thực hành và trò chơi Tin học dành cho lớp 3.",
  },
  "ung-dung": {
    title: "Ứng dụng",
    description: "Công cụ luyện tập Tin học.",
  },
};

const explorer = document.querySelector("#explorer");
const heading = document.querySelector("#folder-heading");
const folderLocation = document.querySelector("#folder-location");
const description = document.querySelector("#folder-description");
const search = document.querySelector("#search");
const appCards = Array.from(document.querySelectorAll(".app-card"));
const noApps = document.querySelector("#no-apps");
const itemCount = document.querySelector("#item-count");
const shortcuts = document.querySelectorAll("[data-open]");
const taskFolder = document.querySelector("#task-folder");
const maximize = document.querySelector("#maximize");
const startButton = document.querySelector("#start-button");
const startPanel = document.querySelector("#start-panel");
let currentFolder = defaultFolder;

function normalize(text) {
  return text.toLocaleLowerCase("vi").normalize("NFD")
    .replace(/\p{Diacritic}/gu, "").replaceAll("đ", "d").trim();
}

function filterApps() {
  const query = normalize(search.value);
  let matches = 0;

  for (const card of appCards) {
    const text = card.querySelector(".app-text").textContent;
    const isMatch = card.dataset.folder === currentFolder
      && normalize(text + " " + (card.dataset.search ?? "")).includes(query);
    card.hidden = !isMatch;
    matches += Number(isMatch);
  }

  noApps.hidden = matches > 0;
  itemCount.textContent = `${matches} ứng dụng`;
}

function setWindowVisible(visible) {
  explorer.hidden = !visible;
  taskFolder.setAttribute("aria-expanded", String(visible));

  for (const shortcut of shortcuts) {
    if (visible && shortcut.dataset.open === currentFolder) {
      shortcut.setAttribute("aria-current", "true");
    } else {
      shortcut.removeAttribute("aria-current");
    }
  }
}

function setMaximized(isMaximized) {
  explorer.classList.toggle("is-maximized", isMaximized);
  const label = isMaximized ? "Khôi phục kích thước" : "Phóng to";
  maximize.setAttribute("aria-label", label);
  maximize.title = label;
  maximize.querySelector(".icon").dataset.icon = isMaximized ? "restore" : "maximize";
}

function setStartOpen(open) {
  startPanel.hidden = !open;
  startButton.setAttribute("aria-expanded", String(open));
}

function showLocation(location) {
  if (location === desktopId) {
    search.value = "";
    setMaximized(false);
    setWindowVisible(false);
    return;
  }

  if (location !== currentFolder) {
    currentFolder = location;
    search.value = "";
  }

  const folder = folders[currentFolder];
  heading.textContent = folder.title;
  folderLocation.textContent = folder.title;
  description.textContent = folder.description;
  filterApps();
  setWindowVisible(true);
}

function readLocation() {
  const hash = window.location.hash.slice(1);
  return hash === desktopId || Object.hasOwn(folders, hash) ? hash : defaultFolder;
}

function navigate(location) {
  setStartOpen(false);
  if (readLocation() !== location) {
    window.history.pushState(null, "", `#${location}`);
  }
  showLocation(location);

  if (location === desktopId) {
    document.querySelector(`.desktop-actions [data-open="${currentFolder}"]`).focus();
  } else {
    heading.focus();
  }
}

for (const shortcut of shortcuts) {
  shortcut.addEventListener("click", () => navigate(shortcut.dataset.open));
}
search.addEventListener("input", filterApps);
window.addEventListener("popstate", () => showLocation(readLocation()));

for (const icon of document.querySelectorAll("[data-double-click-icon]")) {
  const card = icon.closest(".app-card");
  icon.addEventListener("click", event => {
    const isMouse = event.pointerType === "mouse" || (!event.pointerType && matchMedia("(hover: hover)").matches);
    if (!isMouse || event.detail !== 1 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    card.focus({ preventScroll: true });
    card.setAttribute("data-launch-selected", "");
    card.addEventListener("blur", () => card.removeAttribute("data-launch-selected"), { once: true });
  });
}

document.querySelector("#minimize").addEventListener("click", () => {
  setWindowVisible(false);
  taskFolder.focus();
});
document.querySelector("#close").addEventListener("click", () => navigate(desktopId));
maximize.addEventListener("click", () => setMaximized(!explorer.classList.contains("is-maximized")));

taskFolder.addEventListener("click", () => {
  setStartOpen(false);
  if (readLocation() === desktopId) {
    navigate("ung-dung");
    return;
  }
  setWindowVisible(explorer.hidden);
  if (!explorer.hidden) heading.focus();
});

startButton.addEventListener("click", () => {
  const opening = startPanel.hidden;
  setStartOpen(opening);
  if (opening) startPanel.querySelector("button").focus();
});

document.addEventListener("click", (event) => {
  if (!startPanel.hidden && !startPanel.contains(event.target) && !startButton.contains(event.target)) {
    setStartOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !startPanel.hidden) {
    setStartOpen(false);
    startButton.focus();
  }
});

const clock = document.querySelector("#clock");
const clockTime = document.querySelector("#clock-time");
const clockDate = document.querySelector("#clock-date");
const timeZone = "Asia/Ho_Chi_Minh";
const timeFormatter = new Intl.DateTimeFormat("vi-VN", { timeZone, hour: "2-digit", minute: "2-digit" });
const dateFormatter = new Intl.DateTimeFormat("vi-VN", { timeZone, day: "2-digit", month: "2-digit", year: "numeric" });

function updateClock() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clockTime.textContent = timeFormatter.format(now);
  clockDate.textContent = dateFormatter.format(now);
}

showLocation(readLocation());
updateClock();
window.setInterval(updateClock, 1000);
