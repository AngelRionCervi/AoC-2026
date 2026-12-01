import input from "./input.ts";
import { parseInput } from "../utils.ts";

const parsedInput = parseInput(input, "\n");

const occurences = parsedInput.reduce(
  (acc, curr) => {
    const num = Number(curr);
    if (!acc[num]) {
      acc[num] = 0;
    }
    acc[num]++;

    return acc;
  },
  {} as Record<number, number>,
);

const firstThree = Object.fromEntries(
  Object.entries(occurences)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3),
);

const result = Object.keys(firstThree).reduce((acc, curr) => acc * Number(curr), 1);

console.log(`Result day 1 part 1: ${result}`);
