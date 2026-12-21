import render from "../_astro/client.CzWaolnw.js";
import ToolHost from "../_astro/ToolHost.ZO4q6KnM.js?v=9";

async function mount(root) {
  const toolId = root.dataset.tool;
  const component = toolId === "geometry"
    ? (await import("../_astro/BookPractice.DkXJPyzM.js")).default
    : ToolHost;
  render(root)(component, { toolId }, {}, { client: "only" });
}

for (const root of document.querySelectorAll("[data-tool]")) {
  mount(root).catch(() => {
    root.textContent = "Chưa mở được bài tập. Em hãy tải lại trang.";
  });
}
