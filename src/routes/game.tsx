import { useCallback, useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  ArrowRight,
  Bot,
  Check,
  CircleHelp,
  Flag,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  Trophy,
  X,
} from "lucide-react";
import {
  boardCell,
  drawDeckCard,
  ladders,
  phishHookScenarios,
  positionAfterRoll,
  resolveSpecialLanding,
  safeLinkQuestions,
  shuffleDeck,
  snakes,
  type PhishHookScenario,
  type SafeLinkQuestion,
} from "@/lib/cyber-game";

export const Route = createFileRoute("/game")({
  head: () => ({
    meta: [
      { title: "Play the Game | VISION Cyber Solutions" },
      { name: "description", content: "Play Snakes and Ladders: Phish Hooks and Safe Links Edition." },
      { property: "og:title", content: "Play the Game | VISION Cyber Solutions" },
      { property: "og:description", content: "Practise spotting cyber threats in a playable learning game." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GamePage,
});

const tokenColors = [
  "var(--player-one)",
  "var(--player-two)",
  "var(--player-three)",
  "var(--player-four)",
  "var(--player-five)",
];
const computerNames = ["Cyberbot Alpha", "Cyberbot Beta", "Cyberbot Gamma"];

type Player = {
  id: string;
  name: string;
  color: string;
  kind: "human" | "computer";
  position: number;
};

type PendingEvent =
  | { kind: "ladder"; from: number; to: number; card: SafeLinkQuestion }
  | { kind: "snake"; from: number; to: number; card: PhishHookScenario };

type AnswerFeedback = {
  correct: boolean;
  selectedLabel: string;
  finalPosition: number;
};

function colorAt(index: number): string {
  return tokenColors[index] ?? tokenColors[0] ?? "var(--player-one)";
}

function coordinate(position: number): { x: number; y: number } {
  const cell = boardCell(position);
  return { x: (cell.column - 0.5) * 10, y: (cell.row - 0.5) * 10 };
}

function Board({ players }: { players: Player[] }) {
  return (
    <div className="board-wrap" aria-label="Traditional 10 by 10 board with 100 numbered squares">
      <div className="board-grid">
        {Array.from({ length: 100 }, (_, index) => index + 1).map((position) => {
          const cell = boardCell(position);
          const ladder = ladders.find((connection) => connection.from === position);
          const snake = snakes.find((connection) => connection.from === position);
          const occupants = players.filter((player) => player.position === position);
          const typeClass = ladder ? " board-cell--ladder" : snake ? " board-cell--snake" : "";
          const endpointClass = position === 1 ? " board-cell--start" : position === 100 ? " board-cell--finish" : "";
          const labels = [
            `Square ${position}`,
            position === 1 ? "start" : "",
            position === 100 ? "finish" : "",
            ladder ? `Safe Link ladder to ${ladder.to}` : "",
            snake ? `Phish Hook snake to ${snake.to}` : "",
            ...occupants.map((player) => player.name),
          ].filter(Boolean).join(", ");

          return (
            <div
              key={position}
              className={`board-cell${typeClass}${endpointClass}`}
              style={{ gridRow: cell.row, gridColumn: cell.column }}
              aria-label={labels}
              title={labels}
            >
              <span className="board-cell-content">
                <span>{position}</span>
                {position === 1 && <span className="board-flag">GO</span>}
                {position === 100 && <span className="board-flag">FINISH</span>}
                {ladder && <span className="board-flag" aria-hidden="true">↗</span>}
                {snake && <span className="board-flag board-flag--danger" aria-hidden="true">↘</span>}
              </span>
              <span className="board-tokens">
                {occupants.map((player) => (
                  <span
                    key={player.id}
                    className="board-token"
                    style={{ backgroundColor: player.color }}
                    aria-label={player.name}
                    title={player.name}
                  />
                ))}
              </span>
            </div>
          );
        })}
        <svg className="board-overlay" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {ladders.map(({ from, to }) => {
            const start = coordinate(from);
            const end = coordinate(to);
            const dx = end.x - start.x;
            const dy = end.y - start.y;
            const length = Math.hypot(dx, dy) || 1;
            const offsetX = (-dy / length) * 0.72;
            const offsetY = (dx / length) * 0.72;
            const railOne = `M ${start.x + offsetX} ${start.y + offsetY} L ${end.x + offsetX} ${end.y + offsetY}`;
            const railTwo = `M ${start.x - offsetX} ${start.y - offsetY} L ${end.x - offsetX} ${end.y - offsetY}`;
            return (
              <g key={`ladder-${from}`}>
                <path className="ladder-path" d={railOne} />
                <path className="ladder-path" d={railTwo} />
                {Array.from({ length: 5 }, (_, rungIndex) => {
                  const progress = (rungIndex + 1) / 6;
                  const x = start.x + dx * progress;
                  const y = start.y + dy * progress;
                  return <path key={rungIndex} className="ladder-rung" d={`M ${x - offsetX} ${y - offsetY} L ${x + offsetX} ${y + offsetY}`} />;
                })}
              </g>
            );
          })}
          {snakes.map(({ from, to }) => {
            const start = coordinate(from);
            const end = coordinate(to);
            const midY = (start.y + end.y) / 2;
            return (
              <path
                key={`snake-${from}`}
                className="snake-path"
                d={`M ${start.x} ${start.y} C ${start.x + 5} ${midY - 5}, ${end.x - 5} ${midY + 5}, ${end.x} ${end.y}`}
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
}

function GamePage() {
  const [mode, setMode] = useState<"single" | "multi">("single");
  const [computerCount, setComputerCount] = useState(1);
  const [humanCount, setHumanCount] = useState(2);
  const [playerNames, setPlayerNames] = useState(["You", "Player 2", "Player 3", "Player 4", "Player 5"]);
  const [gameStarted, setGameStarted] = useState(false);
  const [players, setPlayers] = useState<Player[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lastRoll, setLastRoll] = useState<number | null>(null);
  const [rolling, setRolling] = useState(false);
  const [winner, setWinner] = useState<Player | null>(null);
  const [safeDeck, setSafeDeck] = useState<SafeLinkQuestion[]>([]);
  const [safeIndex, setSafeIndex] = useState(0);
  const [phishDeck, setPhishDeck] = useState<PhishHookScenario[]>([]);
  const [phishIndex, setPhishIndex] = useState(0);
  const [pendingEvent, setPendingEvent] = useState<PendingEvent | null>(null);
  const [answerFeedback, setAnswerFeedback] = useState<AnswerFeedback | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  const currentPlayer = players[activeIndex];

  const startGame = () => {
    const humanPlayers = mode === "single" ? 1 : humanCount;
    const totalPlayers = mode === "single" ? computerCount + 1 : humanCount;
    const nextPlayers = Array.from({ length: totalPlayers }, (_, index): Player => {
      const isComputer = mode === "single" && index > 0;
      const enteredName = playerNames[index]?.trim();
      return {
        id: `player-${index + 1}`,
        name: isComputer
          ? computerNames[index - 1] ?? `Cyberbot ${index}`
          : enteredName || (humanPlayers === 1 ? "You" : `Player ${index + 1}`),
        color: colorAt(index),
        kind: isComputer ? "computer" : "human",
        position: 1,
      };
    });
    setPlayers(nextPlayers);
    setActiveIndex(0);
    setLastRoll(null);
    setWinner(null);
    setSafeDeck(shuffleDeck(safeLinkQuestions));
    setSafeIndex(0);
    setPhishDeck(shuffleDeck(phishHookScenarios));
    setPhishIndex(0);
    setPendingEvent(null);
    setAnswerFeedback(null);
    setHistory([`Game started with ${totalPlayers} ${totalPlayers === 1 ? "player" : "players"}.`]);
    setGameStarted(true);
  };

  const finishAnswer = useCallback((selectedIndex: number) => {
    if (!pendingEvent || answerFeedback || !currentPlayer) return;
    const correctIndex = pendingEvent.kind === "ladder"
      ? pendingEvent.card.correctIndex
      : pendingEvent.card.isPhishing ? 1 : 0;
    const correct = selectedIndex === correctIndex;
    const selectedLabel = pendingEvent.kind === "ladder"
      ? pendingEvent.card.options[selectedIndex] ?? "Your selected answer"
      : selectedIndex === 1 ? "Phishing / Suspicious" : "Legitimate";
    const finalPosition = resolveSpecialLanding(pendingEvent.kind, pendingEvent.from, pendingEvent.to, correct);
    setPlayers((current) => current.map((player, index) =>
      index === activeIndex ? { ...player, position: finalPosition } : player,
    ));
    setAnswerFeedback({ correct, selectedLabel, finalPosition });
    const outcome = pendingEvent.kind === "ladder"
      ? correct ? `climbed the Safe Link ladder to ${finalPosition}` : `stayed at ${finalPosition}`
      : correct ? `avoided the Phish Hook at ${pendingEvent.from}` : `slid down to ${finalPosition}`;
    setHistory((items) => [`${currentPlayer.name} ${outcome}.`, ...items].slice(0, 10));
  }, [activeIndex, answerFeedback, currentPlayer, pendingEvent]);

  const rollDice = useCallback(async () => {
    if (!gameStarted || rolling || pendingEvent || winner || !currentPlayer || players.length === 0) return;
    setRolling(true);
    await new Promise<void>((resolve) => window.setTimeout(resolve, 420));
    const roll = Math.floor(Math.random() * 6) + 1;
    const landedAt = positionAfterRoll(currentPlayer.position, roll);
    setLastRoll(roll);
    setPlayers((current) => current.map((player, index) =>
      index === activeIndex ? { ...player, position: landedAt } : player,
    ));
    setHistory((items) => [`${currentPlayer.name} rolled ${roll} and reached square ${landedAt}.`, ...items].slice(0, 10));
    setRolling(false);

    if (landedAt >= 100) {
      const winningPlayer = { ...currentPlayer, position: 100 };
      setPlayers((current) => current.map((player, index) => index === activeIndex ? winningPlayer : player));
      setWinner(winningPlayer);
      setHistory((items) => [`${currentPlayer.name} won the game!`, ...items].slice(0, 10));
      return;
    }

    const ladder = ladders.find((connection) => connection.from === landedAt);
    if (ladder) {
      const drawn = drawDeckCard(safeDeck, safeIndex, safeLinkQuestions);
      if (drawn) {
        setSafeDeck(drawn.deck);
        setSafeIndex(drawn.nextIndex);
        setPendingEvent({ kind: "ladder", from: ladder.from, to: ladder.to, card: drawn.card });
        return;
      }
    }
    const snake = snakes.find((connection) => connection.from === landedAt);
    if (snake) {
      const drawn = drawDeckCard(phishDeck, phishIndex, phishHookScenarios);
      if (drawn) {
        setPhishDeck(drawn.deck);
        setPhishIndex(drawn.nextIndex);
        setPendingEvent({ kind: "snake", from: snake.from, to: snake.to, card: drawn.card });
        return;
      }
    }
    setActiveIndex((index) => (index + 1) % players.length);
  }, [activeIndex, currentPlayer, gameStarted, pendingEvent, phishDeck, phishIndex, players.length, rolling, safeDeck, safeIndex, winner]);

  useEffect(() => {
    if (!gameStarted || winner || pendingEvent || rolling || !currentPlayer || currentPlayer.kind !== "computer") return;
    const timeout = window.setTimeout(() => { void rollDice(); }, 900);
    return () => window.clearTimeout(timeout);
  }, [currentPlayer, gameStarted, pendingEvent, rollDice, rolling, winner]);

  useEffect(() => {
    if (!pendingEvent || answerFeedback || !currentPlayer || currentPlayer.kind !== "computer") return;
    const timeout = window.setTimeout(() => {
      const correctIndex = pendingEvent.kind === "ladder"
        ? pendingEvent.card.correctIndex
        : pendingEvent.card.isPhishing ? 1 : 0;
      const accuracy = pendingEvent.kind === "ladder"
        ? pendingEvent.card.difficulty === "Beginner" ? 0.88 : pendingEvent.card.difficulty === "Intermediate" ? 0.72 : 0.58
        : pendingEvent.card.difficulty === "Beginner" ? 0.9 : pendingEvent.card.difficulty === "Intermediate" ? 0.75 : 0.6;
      const choosesCorrectly = Math.random() < accuracy;
      const wrongIndex = correctIndex === 0 ? 1 : 0;
      finishAnswer(choosesCorrectly ? correctIndex : wrongIndex);
    }, 850);
    return () => window.clearTimeout(timeout);
  }, [answerFeedback, currentPlayer, finishAnswer, pendingEvent]);

  useEffect(() => {
    if (!pendingEvent || !answerFeedback || !currentPlayer || currentPlayer.kind !== "computer") return;
    const timeout = window.setTimeout(() => {
      setPendingEvent(null);
      setAnswerFeedback(null);
      setActiveIndex((index) => (index + 1) % players.length);
    }, 1400);
    return () => window.clearTimeout(timeout);
  }, [answerFeedback, currentPlayer, pendingEvent, players.length]);

  const resetGame = () => {
    setGameStarted(false);
    setPlayers([]);
    setActiveIndex(0);
    setLastRoll(null);
    setRolling(false);
    setWinner(null);
    setPendingEvent(null);
    setAnswerFeedback(null);
    setHistory([]);
  };

  const confirmRestart = () => {
    if (window.confirm("Restart this game and return to player setup?")) resetGame();
  };

  const continueAfterCard = () => {
    setPendingEvent(null);
    setAnswerFeedback(null);
    setActiveIndex((index) => (index + 1) % players.length);
  };

  const changeName = (index: number, value: string) => {
    setPlayerNames((current) => current.map((name, currentIndex) => currentIndex === index ? value : name));
  };

  const setupHumanCount = mode === "single" ? 1 : humanCount;

  return (
    <div className="game-page">
      <section className="page-hero game-heading">
        <div className="site-container page-hero-inner">
          <p className="eyebrow"><span className="eyebrow-dot" /> PLAY TO LEARN</p>
          <h1>Snakes &amp; Ladders:<br /><span className="text-primary">Phish Hooks and Safe Links</span></h1>
          <p>Climb your way to cybersecurity awareness. Answer questions, identify suspicious messages, and avoid phishing traps. Every move is an opportunity to learn.</p>
        </div>
      </section>

      <div className="site-container page-content">
        {winner ? (
          <section className="winner-card" aria-live="polite">
            <div className="winner-icon"><Trophy size={31} /></div>
            <p className="eyebrow" style={{ justifyContent: "center" }}>AWARENESS CHAMPION</p>
            <h2>{winner.name} reached square 100!</h2>
            <p>Great instincts. You paused, checked the clues, and made safer choices all the way to the finish.</p>
            <div className="winner-actions">
              <button type="button" className="button button-primary" onClick={resetGame}>Play again <RotateCcw size={16} /></button>
              <Link to="/" className="button button-outline">Return home</Link>
            </div>
          </section>
        ) : (
          <div className="game-layout">
            <aside className="game-side game-panel">
              {!gameStarted ? (
                <>
                  <h2>Set up your game</h2>
                  <p>Choose how to play, then give each human player a name. Tokens are assigned distinct colours automatically.</p>
                  <span className="setup-label">Game mode</span>
                  <div className="setup-options">
                    <button className="choice-button" type="button" aria-pressed={mode === "single"} onClick={() => setMode("single")}>Single player</button>
                    <button className="choice-button" type="button" aria-pressed={mode === "multi"} onClick={() => setMode("multi")}>Pass and play</button>
                  </div>
                  {mode === "single" ? (
                    <>
                      <span className="setup-label">Computer opponents</span>
                      <div className="setup-options" aria-label="Number of computer opponents">
                        {[1, 2, 3].map((count) => (
                          <button key={count} className="choice-button" type="button" aria-pressed={computerCount === count} onClick={() => setComputerCount(count)}>
                            {count} {count === 1 ? "opponent" : "opponents"}
                          </button>
                        ))}
                      </div>
                      <div className="setup-name-list">
                        <label className="setup-name-row">
                          <span className="setup-token" style={{ backgroundColor: colorAt(0) }} />
                          <input aria-label="Your player name" maxLength={24} value={playerNames[0] ?? "You"} onChange={(event) => changeName(0, event.target.value)} />
                        </label>
                        {Array.from({ length: computerCount }, (_, index) => (
                          <div key={index} className="setup-name-row">
                            <span className="setup-token" style={{ backgroundColor: colorAt(index + 1) }} />
                            <span className="muted-note">{computerNames[index] ?? `Cyberbot ${index + 1}`} · computer</span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="setup-label">Human players</span>
                      <div className="setup-options" aria-label="Number of human players">
                        {[2, 3, 4, 5].map((count) => (
                          <button key={count} className="choice-button" type="button" aria-pressed={humanCount === count} onClick={() => setHumanCount(count)}>
                            {count} players
                          </button>
                        ))}
                      </div>
                      <div className="setup-name-list">
                        {Array.from({ length: humanCount }, (_, index) => (
                          <label key={index} className="setup-name-row">
                            <span className="setup-token" style={{ backgroundColor: colorAt(index) }} />
                            <input
                              aria-label={`Player ${index + 1} name`}
                              maxLength={24}
                              placeholder={`Player ${index + 1}`}
                              value={playerNames[index] ?? ""}
                              onChange={(event) => changeName(index, event.target.value)}
                            />
                          </label>
                        ))}
                      </div>
                    </>
                  )}
                  <details className="game-rules">
                    <summary>How to play</summary>
                    <p>Roll to move. A green ladder starts a Safe Link question: answer correctly to climb. A red snake starts a Phish Hook scenario: identify it correctly to avoid sliding. Reach or pass 100 to win.</p>
                  </details>
                  <button type="button" className="button button-primary setup-start" onClick={startGame}>Start game <ArrowRight size={16} /></button>
                </>
              ) : (
                <>
                  <div className="board-topline">
                    <h2>Game control</h2>
                    <span className="status-pill">{mode === "single" ? "Single player" : "Pass and play"}</span>
                  </div>
                  <div className="active-turn" aria-live="polite">
                    <span className="setup-token" style={{ backgroundColor: currentPlayer?.color ?? colorAt(0) }} />
                    <span><strong>{currentPlayer?.name ?? "Waiting"}</strong><small>{currentPlayer?.kind === "computer" ? "Computer's turn" : "Your turn"}</small></span>
                    {currentPlayer?.kind === "computer" && <Bot className="ml-auto text-primary" size={18} />}
                  </div>
                  <div className="dice-area">
                    <div className={`dice-face${rolling ? " dice-face--rolling" : ""}`} aria-label={lastRoll === null ? "Dice not rolled yet" : `Dice shows ${lastRoll}`}>
                      {rolling ? <ArrowLeftRight size={26} /> : lastRoll ?? "?"}
                    </div>
                    <span className="dice-meta">
                      {rolling ? "Rolling…" : lastRoll === null ? "Roll from 1 to 6" : `Last roll: ${lastRoll}`}
                    </span>
                  </div>
                  <div className="game-actions">
                    <button type="button" className="button button-primary" onClick={() => void rollDice()} disabled={rolling || currentPlayer?.kind === "computer" || Boolean(pendingEvent)}>
                      Roll dice <ArrowRight size={15} />
                    </button>
                    <button type="button" className="button button-quiet" onClick={confirmRestart} disabled={rolling}>
                      Restart <RotateCcw size={14} />
                    </button>
                  </div>
                  <div className="leaderboard" aria-label="Player positions">
                    {players.map((player, index) => (
                      <div key={player.id} className={`leaderboard-row${index === activeIndex ? " leaderboard-row--active" : ""}`}>
                        <span className="setup-token" style={{ backgroundColor: player.color }} />
                        <span><strong>{player.name}</strong><small>{player.kind === "computer" ? "Computer" : "Player"}{index === activeIndex ? " · active" : ""}</small></span>
                        <span className="position-pill">{player.position}/100</span>
                      </div>
                    ))}
                  </div>
                  <div className="game-rules">
                    <span className="setup-label" style={{ marginTop: 0 }}>Recent activity</span>
                    {history.length > 0 ? (
                      <ul className="history-list" aria-live="polite">
                        {history.map((item, index) => <li className="history-item" key={`${item}-${index}`}>{item}</li>)}
                      </ul>
                    ) : <p className="muted-note">Your turns will appear here.</p>}
                  </div>
                </>
              )}
            </aside>

            <section className="board-panel" aria-label="Game board">
              <div className="board-topline">
                <h2>Cybersecurity awareness board</h2>
                <div className="board-legend">
                  <span className="legend-item"><span className="legend-dot" /> Safe Link ladder</span>
                  <span className="legend-item"><span className="legend-dot legend-dot--danger" /> Phish Hook snake</span>
                </div>
              </div>
              <Board players={gameStarted ? players : []} />
              <div className="board-footer">
                <span>Start: square 1</span>
                <span>Finish: reach or pass square 100</span>
              </div>
            </section>
          </div>
        )}

        {!winner && <p className="muted-note" style={{ marginTop: "1rem" }}><CircleHelp size={13} style={{ display: "inline", verticalAlign: "-2px" }} /> &nbsp;Built for local play on one device; no account or internet multiplayer is needed.</p>}
      </div>

      {pendingEvent && currentPlayer && (
        <div className="game-modal-backdrop" role="presentation">
          <section className="game-modal" role="dialog" aria-modal="true" aria-labelledby="event-title" aria-describedby="event-prompt">
            {pendingEvent.kind === "ladder" ? (
              <>
                <span className="modal-kicker"><ShieldCheck size={14} /> SAFE LINK · LADDER {pendingEvent.from} → {pendingEvent.to}</span>
                <h2 id="event-title">Choose the safer move</h2>
                <p id="event-prompt" className="modal-question">{pendingEvent.card.prompt}</p>
                <div className="modal-meta">
                  <span className="status-pill">{pendingEvent.card.difficulty}</span>
                  <span className="status-pill">{pendingEvent.card.category}</span>
                </div>
                {currentPlayer.kind === "computer" && !answerFeedback && <p className="muted-note">Cyberbot is weighing the clues…</p>}
                <div className="answer-list">
                  {pendingEvent.card.options.map((option, index) => (
                    <button key={option} type="button" className="answer-button" disabled={Boolean(answerFeedback) || currentPlayer.kind === "computer"} onClick={() => finishAnswer(index)}>
                      <span className="answer-letter">{String.fromCharCode(65 + index)}</span>{option}
                    </button>
                  ))}
                </div>
                {answerFeedback && (
                  <div className={`answer-feedback${answerFeedback.correct ? "" : " answer-feedback--wrong"}`}>
                    <strong>{answerFeedback.correct ? "Correct — you climbed the ladder." : "Not quite — stay on this square."}</strong>
                    <p>{pendingEvent.card.explanation}</p>
                    <small>Your answer: {answerFeedback.selectedLabel}. Position: square {answerFeedback.finalPosition}.</small>
                  </div>
                )}
              </>
            ) : (
              <>
                <span className="modal-kicker modal-kicker--danger"><TriangleAlert size={14} /> PHISH HOOK · SNAKE {pendingEvent.from} → {pendingEvent.to}</span>
                <h2 id="event-title">Could this message be trusted?</h2>
                <p className="modal-question"><strong>{pendingEvent.card.title}</strong> · {pendingEvent.card.channel}</p>
                <div className="modal-context">{pendingEvent.card.message}</div>
                <div className="modal-meta">
                  <span className="status-pill">{pendingEvent.card.difficulty}</span>
                  <span className="status-pill">{pendingEvent.card.category}</span>
                </div>
                {currentPlayer.kind === "computer" && !answerFeedback && <p className="muted-note">Cyberbot is checking the message…</p>}
                <div className="answer-list">
                  {[
                    { label: "Legitimate", index: 0, icon: <Check size={16} /> },
                    { label: "Phishing / Suspicious", index: 1, icon: <X size={16} /> },
                  ].map((choice) => (
                    <button key={choice.label} type="button" className="answer-button" disabled={Boolean(answerFeedback) || currentPlayer.kind === "computer"} onClick={() => finishAnswer(choice.index)}>
                      <span className="answer-letter">{choice.icon}</span>{choice.label}
                    </button>
                  ))}
                </div>
                {answerFeedback && (
                  <div className={`answer-feedback${answerFeedback.correct ? "" : " answer-feedback--wrong"}`}>
                    <strong>{answerFeedback.correct ? "Correct — you avoided the trap." : `Not quite — the token slides to square ${answerFeedback.finalPosition}.`}</strong>
                    <p>{pendingEvent.card.explanation}</p>
                    <small>Your answer: {answerFeedback.selectedLabel}. Position: square {answerFeedback.finalPosition}.</small>
                  </div>
                )}
              </>
            )}
            {answerFeedback && (currentPlayer.kind === "human" || winner) && (
              <div className="modal-actions">
                <button type="button" className="button button-primary" onClick={continueAfterCard}>Continue <ArrowRight size={15} /></button>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}