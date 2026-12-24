import "@johnmorrisdotca/jarajara/element/define";
import { createApp, h } from "vue";

createApp({
  render: () => h("jarajara-rack", {
    tiles: "234m567p3456s11z77z",
    size: "medium",
    cloth: "green",
  }),
}).mount("#hand");
