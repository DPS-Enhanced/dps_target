import { fetchNui } from "./fetchNui.js";

const optionsWrapper = document.getElementById("options-wrapper");

function onClick() {
  // when nuifocus is disabled after a click, the hover event is never released
  this.style.pointerEvents = "none";

  fetchNui("select", [this.targetType, this.targetId, this.zoneId]);
  setTimeout(() => (this.style.pointerEvents = "auto"), 100);
}

// A tag is one or two short words: a cost or a state.
const TAG_MOST = 14;

export function createOptions(type, data, id, zoneId) {
  if (data.hide) return;

  const option = document.createElement("div");
  option.className = "option-container";
  option.targetType = type;
  option.targetId = id;
  option.zoneId = zoneId;

  // The label goes on the page as plain text, never as markup. Labels can carry player names.
  // A card carries words only, so an icon or an icon colour a script sends is not drawn.
  const label = document.createElement("p");
  label.className = "option-label";
  label.textContent = String(data.label ?? "");
  option.append(label);

  // A script may add `tag = '$42'` to a choice. It is plain text too.
  if (typeof data.tag === "string" && data.tag.trim()) {
    const tag = document.createElement("span");
    tag.className = "option-tag";
    tag.textContent = data.tag.trim().slice(0, TAG_MOST);
    option.append(tag);
  }

  option.addEventListener("click", onClick);
  optionsWrapper.appendChild(option);
}
