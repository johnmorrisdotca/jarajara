import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { Hand } from "./Hand";

createRoot(document.querySelector("#hand")!).render(createElement(Hand));
