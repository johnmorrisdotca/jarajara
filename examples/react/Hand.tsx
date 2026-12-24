import "@johnmorrisdotca/jarajara/element/define";
import { createElement } from "react";

export function Hand() {
  return createElement("jarajara-rack", {
    tiles: "234m567p3456s11z77z",
    size: "medium",
    cloth: "green",
  });
}
