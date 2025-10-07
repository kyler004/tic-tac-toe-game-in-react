import React, { useState, useEffect } from "react";
import { RotateCcw, Trophy, Users } from "lucide-react";

const App = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
  const [winningLine, setWinningLine] = useState([]);

  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // Rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // Columns
    [0, 4, 8],
    [2, 4, 6], // Diagonals
  ];

  const checkWinner = (squares) => {
    for (let combination of winningCombinations) {
      const [a, b, c] = combination;
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return { winner: squares[a], line: combination };
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);

    const result = checkWinner(newBoard);

    if (result) {
      setWinner(result.winner);
      setWinningLine(result.line);
      setGameOver(true);
      setScores((prev) => ({
        ...prev,
        [result.winner]: prev[result.winner] + 1,
      }));
    } else if (newBoard.every((square) => square !== null)) {
      setGameOver(true);
      setWinner("draw");
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
    } else {
      setIsXNext(!isXNext);
    }
  };

  const resetGame = () => {
      setBoard(Array(9).fill(null));
      setWinner(null);
      setIsXNext(false);
      setGameOver(false);
      setWinningLine([]);
  };

  const resetScores = () => {
      setScores({X: 0, O: 0, draws: 0});
  };

    const getSquareClass = (index) => {
        let baseClass = "w-20 h-20 border-2 border-gray-300 text-4xl font-bold flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-gray-50";

        if (winningLine.includes(index)) {
            baseClass += " bg-green-100 border-green-400 text-green-700";
        } else if (board[index]) {
            baseClass += board[index] === 'X' ? " text-blue-600" : " text-red-600";
        }

        if (gameOver) {
            baseClass += " cursor-not-allowed";
        }

        return baseClass;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4 flex items-center justify-center">
            <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                        <Users className="w-8 h-8 text-purple-600" />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">Tic-Tac-Toe</h1>
                    <div className="flex items-center justify-center space-x-4">
                        <div className="text-sm font-medium text-gray-600">
                            Current Player:
                            <span className={`ml-2 px-3 py-1 rounded-full text-white ${
                                isXNext ? 'bg-blue-500' : 'bg-red-500'
                            }`}>
                {isXNext ? 'X' : 'O'}
              </span>
                        </div>
                    </div>
                </div>

                {/* Score Board */}
                <div className="bg-gray-50 rounded-2xl p-4 mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                            <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
                            Score Board
                        </h3>
                        <button
                            onClick={resetScores}
                            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                        >
                            Reset
                        </button>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="bg-blue-100 rounded-lg p-3">
                            <div className="text-2xl font-bold text-blue-600">X</div>
                            <div className="text-sm text-gray-600">{scores.X} wins</div>
                        </div>
                        <div className="bg-gray-100 rounded-lg p-3">
                            <div className="text-2xl font-bold text-gray-600">−</div>
                            <div className="text-sm text-gray-600">{scores.draws} draws</div>
                        </div>
                        <div className="bg-red-100 rounded-lg p-3">
                            <div className="text-2xl font-bold text-red-600">O</div>
                            <div className="text-sm text-gray-600">{scores.O} wins</div>
                        </div>
                    </div>
                </div>

                {/* Game Status */}
                {gameOver && (
                    <div className="text-center mb-6">
                        <div className={`inline-block px-6 py-3 rounded-full text-lg font-semibold ${
                            winner === 'draw'
                                ? 'bg-gray-100 text-gray-700'
                                : winner === 'X'
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'bg-red-100 text-red-700'
                        }`}>
                            {winner === 'draw' ? "It's a Draw!" : `Player ${winner} Wins!`}
                        </div>
                    </div>
                )}

                {/* Game Board */}
                <div className="grid grid-cols-3 gap-2 mb-6 justify-center">
                    {board.map((square, index) => (
                        <button
                            key={index}
                            className={getSquareClass(index)}
                            onClick={() => handleClick(index)}
                            disabled={gameOver || square !== null}
                        >
                            {square}
                        </button>
                    ))}
                </div>

                {/* Controls */}
                <div className="flex justify-center">
                    <button
                        onClick={resetGame}
                        className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-medium transition-colors"
                    >
                        <RotateCcw className="w-5 h-5" />
                        <span>New Game</span>
                    </button>
                </div>

                {/* Game Rules */}
                <div className="mt-8 p-4 bg-gray-50 rounded-xl">
                    <h4 className="font-semibold text-gray-800 mb-2">How to Play:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Players take turns placing X and O</li>
                        <li>• Get three in a row to win</li>
                        <li>• Rows, columns, or diagonals count</li>
                        <li>• If all squares fill up, it's a draw</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default App;
