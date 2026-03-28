import type { GameSession, Move, PlayerChoice } from "./types.js";

export class SessionStore {
  private readonly sessions = new Map<number, GameSession>();

  create(chatId: number, messageId: number): GameSession {
    const session: GameSession = {
      chatId,
      messageId,
      createdAt: Date.now(),
      choices: new Map<number, PlayerChoice>(),
    };

    this.sessions.set(chatId, session);
    return session;
  }

  get(chatId: number): GameSession | undefined {
    return this.sessions.get(chatId);
  }

  saveChoice(chatId: number, userId: number, username: string | undefined, move: Move): GameSession | undefined {
    const session = this.sessions.get(chatId);

    if (!session) {
      return undefined;
    }

    session.choices.set(userId, {
      move,
      userId,
      username,
    });

    return session;
  }

  clear(chatId: number): void {
    this.sessions.delete(chatId);
  }
}
