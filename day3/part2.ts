import input from "./input.ts";
import { parseInput } from "../utils.ts";

const parsedInput = parseInput(input, "\n");

const doneSquares: string[][] = [];

function detectSquares(x: number, y: number) {
  let count = 0;
  const yMax = parsedInput.length - y;
  const xMax = parsedInput[y].length - x;

  for (let r = 0; r < parsedInput.length; r++) {
    for (let a = 1; a < yMax * xMax; a++) {
      const ax = x + a;
      const ay = y + a;

      const rightTop = parsedInput[y + r]?.[ax - r];
      const leftBottom = parsedInput[ay - r]?.[x - r];
      const rightBottom = parsedInput[ay]?.[ax - r * 2];

      if (!rightTop || !leftBottom || !rightBottom) continue;

      if ([rightBottom, leftBottom, rightTop].join("") === "###") {
        const coords = {
          leftTop: { y, x },
          rightTop: { y: y + r, x: ax - r },
          leftBottom: { y: ay - r, x: x - r },
          rightBottom: { y: ay, x: ax - r * 2 },
        };

        const doneCoords = Object.values(coords).map((c) => `${c.y},${c.x}`);

        // there is obviously a better solution...
        if (doneSquares.some((coords) => coords.every((c) => doneCoords.includes(c)))) continue;

        doneSquares.push(doneCoords);
        count++;
      }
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

console.log(`Result day 3 part 2: ${result}`);
