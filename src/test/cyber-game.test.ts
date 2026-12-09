import { describe, expect, it } from "vitest";

import {
  boardCell,
  drawDeckCard,
  ladders,
  phishHookScenarios,
  positionAfterRoll,
  resolveSpecialLanding,
  safeLinkQuestions,
  snakes,
} from "@/lib/cyber-game";

describe("cybersecurity Snakes and Ladders rules", () => {
  it("allows a player to reach or pass square 100", () => {
    expect(positionAfterRoll(97, 6)).toBe(100);
  });

  it("moves up a Safe Link ladder only after a correct answer", () => {
    expect(resolveSpecialLanding("ladder", 3, 16, true)).toBe(16);
    expect(resolveSpecialLanding("ladder", 3, 16, false)).toBe(3);
  });

  it("avoids a Phish Hook snake when the player identifies it correctly", () => {
    expect(resolveSpecialLanding("snake", 18, 6, true)).toBe(18);
    expect(resolveSpecialLanding("snake", 18, 6, false)).toBe(6);
  });

  it("uses the traditional alternating board numbering", () => {
    expect(boardCell(1)).toEqual({ row: 10, column: 1 });
    expect(boardCell(10)).toEqual({ row: 10, column: 10 });
    expect(boardCell(11)).toEqual({ row: 9, column: 10 });
    expect(boardCell(20)).toEqual({ row: 9, column: 1 });
    expect(boardCell(100)).toEqual({ row: 1, column: 10 });
  });

  it("includes the brief's mapped snakes and ladders", () => {
    expect(ladders.map(({ from, to }) => [from, to])).toEqual([
      [3, 16], [8, 23], [20, 38], [28, 47], [36, 57], [51, 67], [71, 91],
    ]);
    expect(snakes.map(({ from, to }) => [from, to])).toEqual([
      [18, 6], [32, 10], [48, 26], [62, 43], [79, 58], [94, 74], [99, 78],
    ]);
  });

  it("provides at least 20 unique cards in each shuffled deck", () => {
    expect(safeLinkQuestions.length).toBeGreaterThanOrEqual(20);
    expect(new Set(safeLinkQuestions.map(({ id }) => id)).size).toBe(safeLinkQuestions.length);
    expect(phishHookScenarios.length).toBeGreaterThanOrEqual(20);
    expect(new Set(phishHookScenarios.map(({ id }) => id)).size).toBe(phishHookScenarios.length);

    const first = drawDeckCard(safeLinkQuestions, 0, safeLinkQuestions);
    expect(first).not.toBeNull();
    expect(first?.nextIndex).toBe(1);
  });
});