import input from "./input.ts";
import { parseInput } from "../utils.ts";

const parsedInput = parseInput(input, "");

const serie = ["r", "o", "y", "g", "b", "v"];

let distance = 0;
let lastStop = "r";

for (const point of parsedInput) {
  const pointIndex = serie.indexOf(point);
  const lastStopIndex = serie.indexOf(lastStop);
  let step = 0;

  if (lastStopIndex < pointIndex) {
    step = pointIndex - lastStopIndex;
  } else {
    step = pointIndex + serie.length - lastStopIndex;
  }

  distance += step;
  lastStop = point;
}

console.log(`Result day 2 part 1: ${distance}`);
