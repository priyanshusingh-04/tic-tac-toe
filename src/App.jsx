import { useState } from "react";
import "./App.css";

// All possible winning combinations
const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Check whether a player has won
function checkWinner(board) {
  for (const combination of winningCombinations) {
    const [a, b, c] = combination;

    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return combination;
    }
  }

  return null;
}

// Circle and cross SVG component
function Mark({ symbol }) {
  if (symbol === "O") {
    return (
      <svg
        className="mark"
        viewBox="0 0 100 100"
        aria-hidden="true"
        focusable="false"
      >
        <circle
          cx="50"
          cy="50"
          r="38"
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
        />
      </svg>
    );
  }

  return (
    <svg
      className="mark"
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M 12 12 L 88 88 M 88 12 L 12 88"
        fill="none"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  );
}

function App() {
  // Game board
  const [squares, setSquares] = useState(
    Array(9).fill(null)
  );

  // O starts first
  const [isXNext, setIsXNext] = useState(false);

  // Winning combination
  const [winningLine, setWinningLine] = useState(null);

  // Draw status
  const [isDraw, setIsDraw] = useState(false);

  // Scoreboard
  const [scores, setScores] = useState({
    player1: 0,
    player2: 0,
    draws: 0,
  });

  // Current player
  const currentPlayer = isXNext ? "X" : "O";

  // Check whether the game has finished
  const gameFinished =
    winningLine !== null || isDraw;

  // Identify the winner
  const winner = winningLine
    ? squares[winningLine[0]]
    : null;

  // Handle square click
  function handleSquareClick(index) {
    if (squares[index] !== null || gameFinished) {
      return;
    }

    const newSquares = [...squares];

    newSquares[index] = currentPlayer;

    setSquares(newSquares);

    // Check for a winner
    const result = checkWinner(newSquares);

    if (result) {
      setWinningLine(result);

      setScores((previousScores) => ({
        ...previousScores,

        player1:
          previousScores.player1 +
          (currentPlayer === "O" ? 1 : 0),

        player2:
          previousScores.player2 +
          (currentPlayer === "X" ? 1 : 0),
      }));

      return;
    }

    // Check for a draw
    if (newSquares.every((square) => square !== null)) {
      setIsDraw(true);

      setScores((previousScores) => ({
        ...previousScores,
        draws: previousScores.draws + 1,
      }));

      return;
    }

    // Switch player
    setIsXNext((previous) => !previous);
  }

  // Start a new round while keeping scores
  function handleNewRound() {
    setSquares(Array(9).fill(null));
    setIsXNext(false);
    setWinningLine(null);
    setIsDraw(false);
  }

  return (
    <main className="app-container">

      {/* Header */}
      <header className="header">
        <div className="logo" aria-hidden="true">
          <span className="logo-o">O</span>
          <span className="logo-x">X</span>
        </div>

        <h1>Tic Tac Toe</h1>

        <p>A little competition never hurts.</p>
      </header>

      {/* Scoreboard */}
      <section
        className="scoreboard"
        aria-label="Game scores"
      >
        <div className="score-card">
          <span className="score-symbol blue">O</span>
          <span className="score-label">Player 1</span>
          <span className="score-number">
            {scores.player1}
          </span>
          <span className="score-caption">Wins</span>
        </div>

        <div className="score-card">
          <span className="score-label">Draws</span>
          <span className="score-number">
            {scores.draws}
          </span>
          <span className="score-caption">Rounds</span>
        </div>

        <div className="score-card">
          <span className="score-symbol yellow">X</span>
          <span className="score-label">Player 2</span>
          <span className="score-number">
            {scores.player2}
          </span>
          <span className="score-caption">Wins</span>
        </div>
      </section>

      {/* Game Section */}
      <section className="game-card">

        <div className="game-header">
          <div>
            <h2>Game Board</h2>
            <p>First to get three in a row wins.</p>
          </div>

          <span className="round-badge">
            {gameFinished
              ? "Round completed"
              : "In progress"}
          </span>
        </div>

        {/* Game Status */}
        <div className="game-status" aria-live="polite">
          {winner ? (
            <p className="winner-message">
              <span
                className={
                  winner === "O" ? "blue" : "yellow"
                }
              >
                {winner}
              </span>

              {" "}

              {winner === "O"
                ? "Player 1"
                : "Player 2"}{" "}
              wins!
            </p>
          ) : isDraw ? (
            <p className="draw-message">
              It's a draw! Well played.
            </p>
          ) : (
            <p>
              Current turn:

              <span
                className={`current-symbol ${
                  isXNext ? "yellow" : "blue"
                }`}
              >
                {currentPlayer}
              </span>

              <span>
                {isXNext ? "Player 2" : "Player 1"}
              </span>
            </p>
          )}
        </div>

        {/* Game Board */}
        <div className="game-board">
          {squares.map((square, index) => {
            const isWinningSquare =
              winningLine?.includes(index);

            return (
              <button
                key={index}
                type="button"
                className={`square ${
                  square ? `square-${square}` : ""
                } ${
                  isWinningSquare
                    ? "winning-square"
                    : ""
                }`}
                onClick={() => handleSquareClick(index)}
                disabled={
                  square !== null || gameFinished
                }
                aria-label={
                  `Square ${index + 1}, ${
                    square || "empty"
                  }`
                }
              >
                {square && <Mark symbol={square} />}
              </button>
            );
          })}
        </div>

        {/* New Round Button */}
        <button
          type="button"
          className="new-round-btn"
          onClick={handleNewRound}
          disabled={!gameFinished}
        >
          Play Again ↻
        </button>

      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          Player 1 <span className="blue">O</span>
          {" "}vs{" "}
          Player 2 <span className="yellow">X</span>
        </p>

        <p className="footer-note">
          Scores reset when you refresh the browser.
        </p>
      </footer>

    </main>
  );
}

export default App;