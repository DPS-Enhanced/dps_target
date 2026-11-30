import { createOptions } from "./createOptions.js";

const optionsWrapper = document.getElementById("options-wrapper");
const body = document.body;
const dot = document.getElementById("dot");

window.addEventListener("message", (event) => {
  switch (event.data.event) {
    case "visible": {
      optionsWrapper.textContent = "";
      body.style.visibility = event.data.state ? "visible" : "hidden";
      return dot.classList.remove("on-target");
    }

    case "leftTarget": {
      optionsWrapper.textContent = "";
      return dot.classList.remove("on-target");
    }

    case "setTarget": {
      optionsWrapper.textContent = "";
      dot.classList.add("on-target");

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
