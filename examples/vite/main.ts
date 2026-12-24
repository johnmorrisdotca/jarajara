import "@johnmorrisdotca/jarajara/element/define";

const rack = document.createElement("jarajara-rack");
for (const [name, value] of Object.entries({
  tiles: "234m567p3456s11z77z",
  size: "medium",
  cloth: "green",
}))
  rack.setAttribute(name, value);
document.querySelector("#hand")!.append(rack);
