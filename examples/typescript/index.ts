import { freePairs, geometryOf, layoutFor } from "@johnmorrisdotca/jarajara";
import { type AwaseDeal, generateAwase } from "@johnmorrisdotca/jarajara/awase";

const deal: AwaseDeal = generateAwase(15, "medium", 12345);
const geometry = geometryOf(layoutFor(15)!);
console.log(geometry.layout.slots.length, freePairs(geometry, deal.givens, "group").length > 0);
