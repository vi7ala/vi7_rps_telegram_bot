import type { Move } from "./types.js";

const defeats: Record<Move, Move> = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
};

export function getMoveLabel(move: Move): string {
  switch (move) {
    case "rock":
      return "Камень";
    case "paper":
      return "Бумага";
    case "scissors":
      return "Ножницы";
  }
}

export function getRoundResult(firstMove: Move, secondMove: Move): "draw" | "first" | "second" {
  if (firstMove === secondMove) {
    return "draw";
  }

  return defeats[firstMove] === secondMove ? "first" : "second";
}
