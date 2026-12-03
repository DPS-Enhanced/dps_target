import { createOptions } from "./createOptions.js";

const optionsWrapper = document.getElementById("options-wrapper");
const body = document.body;
const dot = document.getElementById("dot");
const name = document.getElementById("name");

// The name of the thing being looked at is one short line.
const NAME_MOST = 28;

function clear() {
  optionsWrapper.textContent = "";
  name.textContent = "";
  dot.classList.remove("on-target");
}

window.addEventListener("message", (event) => {
  switch (event.data.event) {
    case "visible": {
      clear();
      body.style.visibility = event.data.state ? "visible" : "hidden";
      return;
    }

    case "leftTarget": {
      return clear();
    }

    case "setTarget": {
      clear();
      dot.classList.add("on-target");
      // Plain text, never markup.
      name.textContent = typeof event.data.name === "string" ? event.data.name.slice(0, NAME_MOST) : "";

      if (event.data.options) {
        for (const type in event.data.options) {
          event.data.options[type].forEach((data, id) => {
            createOptions(type, data, id + 1);
          });
        }
      }

      if (event.data.zones) {
        for (let i = 0; i < event.data.zones.length; i++) {
          event.data.zones[i].forEach((data, id) => {
            createOptions("zones", data, id + 1, i + 1);
          });
        }
      }
    }
  }
});
