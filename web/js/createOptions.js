import { fetchNui } from "./fetchNui.js";

const optionsWrapper = document.getElementById("options-wrapper");

function onClick() {
  // when nuifocus is disabled after a click, the hover event is never released
  this.style.pointerEvents = "none";

  fetchNui("select", [this.targetType, this.targetId, this.zoneId]);
  setTimeout(() => (this.style.pointerEvents = "auto"), 100);
}

// Only the characters an icon class or a colour can hold. Anything else is dropped, so a
// script cannot slip markup onto the page through an icon name or a colour.
const ICON = /^[\w\- ]{1,80}$/;
const COLOUR = /^[#\w(),.% ]{1,40}$/;

export function createOptions(type, data, id, zoneId) {
  if (data.hide) return;

  const option = document.createElement("div");
  option.className = "option-container";
  option.targetType = type;
  option.targetId = id;
  option.zoneId = zoneId;

  const icon = document.createElement("i");
  const iconName = typeof data.icon === "string" && ICON.test(data.icon) ? data.icon : "fa-solid fa-circle-dot";
  icon.className = `fa-fw ${iconName} option-icon`;
  if (typeof data.iconColor === "string" && COLOUR.test(data.iconColor)) icon.style.color = data.iconColor;

  // The label goes on the page as plain text, never as markup. Labels can carry player names.
  const label = document.createElement("p");
  label.className = "option-label";
  label.textContent = String(data.label ?? "");

  option.append(icon, label);
  option.addEventListener("click", onClick);
  optionsWrapper.appendChild(option);
}
