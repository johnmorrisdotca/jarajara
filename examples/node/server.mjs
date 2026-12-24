import { checkAwase, generateAwase } from "@johnmorrisdotca/jarajara/awase";

const deal = generateAwase(15, "medium", 12345);
console.log(checkAwase(15, deal.givens, deal.solution).ok);
