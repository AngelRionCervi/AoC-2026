import input from "./input.ts";
import { parseInput } from "../utils.ts";

const parsedInput = parseInput(input, "\n");

function detectSquares(x: number, y: number) {
  const yMax = parsedInput.length - y;
  const xMax = parsedInput[y].length - x;

  let count = 0;

  for (let a = 1; a < yMax * xMax; a++) {
    const ax = x + a;
    const ay = y + a;

    const rightTop = parsedInput[y]?.[ax];
    const leftBottom = parsedInput[ay]?.[x];

    if (!rightTop || !leftBottom) continue;

    const rightBottom = parsedInput[ay][ax];

    if ([rightBottom, leftBottom, rightTop].join("") === "###") {
      count++;
    }
  }

  return count;
}

let result = 0;

for (let y = 0; y < parsedInput.length - 1; y++) {
  for (let x = 0; x < parsedInput[y].length - 1; x++) {
    if (parsedInput[y][x] !== "#") continue;

    result += Number(detectSquares(x, y));
  }
}

console.log(`Result day 3 part 1: ${result}`);
