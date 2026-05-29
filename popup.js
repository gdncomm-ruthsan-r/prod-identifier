const newLinkInput = document.getElementById("newLink");
const addBtn = document.getElementById("addBtn");
const linkList = document.getElementById("linkList");
const cornerSelect = document.getElementById("corner");
const modeSelect = document.getElementById("mode");
const cornerRow = document.getElementById("cornerRow");

let links = [];

function render() {
  linkList.innerHTML = "";
  if (links.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "No links added yet.";
    linkList.appendChild(li);
    return;
  }
  links.forEach((link, i) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = link;
    const del = document.createElement("button");
    del.textContent = "×";
    del.title = "Remove";
    del.addEventListener("click", () => {
      links.splice(i, 1);
      save();
      render();
    });
    li.appendChild(span);
    li.appendChild(del);
    linkList.appendChild(li);
  });
}

function save() {
  chrome.storage.sync.set({
    links,
    corner: cornerSelect.value,
    mode: modeSelect.value
  });
}

// Position dropdown only applies to the danger-box mode.
function updateCornerVisibility() {
  cornerRow.style.display = modeSelect.value === "overlay" ? "none" : "block";
}

function addLink() {
  const value = newLinkInput.value.trim();
  if (value && !links.includes(value)) {
    links.push(value);
    newLinkInput.value = "";
    save();
    render();
  }
}

addBtn.addEventListener("click", addLink);
newLinkInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addLink();
});
cornerSelect.addEventListener("change", save);
modeSelect.addEventListener("change", () => {
  updateCornerVisibility();
  save();
});

// Load saved settings.
chrome.storage.sync.get(
  { links: [], corner: "top-right", mode: "box" },
  (data) => {
    links = data.links;
    cornerSelect.value = data.corner;
    modeSelect.value = data.mode;
    updateCornerVisibility();
    render();
  }
);
