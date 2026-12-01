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

const threeMinIds: number[] = [];

for (let i = 0; i < 3; i++) {
  const withoutThreeMinIds = Object.fromEntries(
    Object.keys(occurences)
      .filter((key) => !threeMinIds.includes(Number(key)))
      .map((key) => [key, occurences[Number(key)]]),
  );

  const minValue = Math.min(...Object.values(withoutThreeMinIds));
  const minId = Object.keys(withoutThreeMinIds).find((key) => withoutThreeMinIds[key] === minValue);
  threeMinIds.push(Number(minId));
}

const result = threeMinIds.reduce((acc, curr) => acc * curr, 1);

console.log(`Result day 1 part 2: ${result}`);
