// Prod Page Identifier — injects a red danger box if the current URL
// matches any user-configured prod link (substring match).

const BOX_ID = "__prod_page_identifier_box__";
const OVERLAY_ID = "__prod_page_identifier_overlay__";

const CORNER_STYLES = {
  "top-left": {
    top: "12px",
    left: "12px",
    right: "auto",
    bottom: "auto",
    transform: "none",
  },
  "top-right": {
    top: "12px",
    right: "12px",
    left: "auto",
    bottom: "auto",
    transform: "none",
  },
  "top-center": {
    top: "12px",
    left: "50%",
    right: "auto",
    bottom: "auto",
    transform: "translateX(-50%)",
  },
  "bottom-left": {
    bottom: "12px",
    left: "12px",
    right: "auto",
    top: "auto",
    transform: "none",
  },
  "bottom-right": {
    bottom: "12px",
    right: "12px",
    left: "auto",
    top: "auto",
    transform: "none",
  },
  "bottom-center": {
    bottom: "12px",
    left: "50%",
    right: "auto",
    top: "auto",
    transform: "translateX(-50%)",
  },
};

function removeAll() {
  [BOX_ID, OVERLAY_ID].forEach((id) => {
    const existing = document.getElementById(id);
    if (existing) existing.remove();
  });
}

function showBox(corner) {
  const box = document.createElement("div");
  box.id = BOX_ID;
  box.textContent = "💀 This is prod content";

  const pos = CORNER_STYLES[corner] || CORNER_STYLES["top-right"];

  Object.assign(box.style, {
    position: "fixed",
    zIndex: "2147483647",
    background: "#d32f2f",
    color: "#ffffff",
    font: "bold 18px/1.3 Arial, sans-serif",
    padding: "12px 22px",
    borderRadius: "8px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.45)",
    pointerEvents: "none",
    userSelect: "none",
    letterSpacing: "0.4px",
    ...pos,
  });

  document.documentElement.appendChild(box);
}

function showOverlay() {
  const overlay = document.createElement("div");
  overlay.id = OVERLAY_ID;

  Object.assign(overlay.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100vw",
    height: "100vh",
    zIndex: "2147483647",
    background: "rgba(211, 47, 47, 0.22)",
    pointerEvents: "none",
    userSelect: "none",
  });

  document.documentElement.appendChild(overlay);
}

function urlMatches(links) {
  const url = window.location.href;
  return links.some((link) => {
    const trimmed = (link || "").trim();
    return trimmed.length > 0 && url.includes(trimmed);
  });
}

function evaluate() {
  chrome.storage.sync.get(
    { links: [], corner: "top-right", mode: "box" },
    (data) => {
      removeAll();
      if (!urlMatches(data.links)) return;
      if (data.mode === "overlay") {
        showOverlay();
      } else {
        showBox(data.corner);
      }
    },
  );
}

// Re-evaluate when settings change (live update without reload).
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "sync" && (changes.links || changes.corner || changes.mode)) {
    evaluate();
  }
});

evaluate();
