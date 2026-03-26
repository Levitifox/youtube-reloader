(() => {
  "use strict";

  const ITEM_ID = "ytp-go-to-timestamp-reload";

  function addItem(menu) {
    if (!menu || menu.querySelector(`#${ITEM_ID}`)) return;

    const sample = menu.querySelector(".ytp-menuitem");
    const item = sample
      ? sample.cloneNode(true)
      : document.createElement("div");
    item.id = ITEM_ID;
    item.classList.add("ytp-menuitem");

    const label =
      item.querySelector(".ytp-menuitem-label") ||
      item.querySelector(".ytp-menuitem-content") ||
      item.querySelector(".ytp-menuitem-text");

    if (label) {
      label.textContent = "Go to current time (reload)";
    } else {
      const newLabel = document.createElement("div");
      newLabel.className = "ytp-menuitem-label";
      newLabel.textContent = "Go to current time (reload)";
      item.appendChild(newLabel);
    }

    item.addEventListener("click", (e) => {
      e.stopPropagation();
      const video = document.querySelector("video");
      if (!video) return;
      const t = Math.floor(video.currentTime);
      const url = new URL(location.href);
      url.searchParams.set("t", `${t}s`);
      location.href = url.href;
    });

    const container = menu.querySelector(".ytp-panel-menu") || menu;
    container.appendChild(item);
  }

  function tryInject() {
    const menu = document.querySelector(".ytp-contextmenu");
    if (menu && menu.style.display !== "none") addItem(menu);
  }

  document.addEventListener("contextmenu", () => {
    setTimeout(tryInject, 50);
  });

  const observer = new MutationObserver(() => {
    tryInject();
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
