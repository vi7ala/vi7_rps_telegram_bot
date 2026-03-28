export type Move = "rock" | "paper" | "scissors";

export type PlayerChoice = {
  move: Move;
  userId: number;
  username?: string;
};

export type GameSession = {
  chatId: number;
  messageId: number;
  createdAt: number;
  choices: Map<number, PlayerChoice>;
};
