import input from "./input.ts";
import { parseInput } from "../utils.ts";

const parsedInput = parseInput(input, "");

const serie = ["r", "o", "y", "g", "b", "v"];

const pointOccurences = parsedInput.reduce(
  (acc, point) => {
    const index = serie.indexOf(point);
    if (!acc[index]) {
      acc[index] = 0;
    }
    acc[index]++;

    return acc;
  },
  {} as Record<number, number>,
);

const rearanged = Object.entries(pointOccurences)
  .reduce((acc, [index, occurence]) => {
    // index is a string for TS ??
    const numberIndex = Number(index);
    acc.splice(numberIndex, 0, new Array(occurence).fill(serie[numberIndex]));

    return acc;
  }, [] as string[][])
  .reverse()
  .flat();

const result = rearanged.reduce(
  (acc, point) => {
    const pointIndex = serie.indexOf(point);
    const step =
      acc.lastStopIndex < pointIndex
        ? pointIndex - acc.lastStopIndex
        : pointIndex + serie.length - acc.lastStopIndex;

    acc.distance += step;
    acc.lastStopIndex = pointIndex;

    return acc;
  },
  { distance: 1, lastStopIndex: 0 },
);

console.log(`Result day 2 part 2: ${result.distance}`);
