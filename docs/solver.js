const EMPTY = ".........";
const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];
const OUTCOMES = { "-1": "Loss", 0: "Draw", 1: "Win" };
const scores = new Map();

function winner(board) {
  const line = LINES.find(([a, b, c]) => board[a] !== "." && board[a] === board[b] && board[a] === board[c]);
  return line ? { mark: board[line[0]], line } : null;
}

function play(board, cell, turn) {
  return board.slice(0, cell) + turn + board.slice(cell + 1);
}

function other(turn) {
  return turn === "X" ? "O" : "X";
}

function score(board, turn) {
  const key = board + turn;
  if (scores.has(key)) return scores.get(key);
  const won = winner(board);
  let value = 0;
  if (won) value = won.mark === turn ? 1 : -1;
  else if (board.includes(".")) value = Math.max(...options(board, turn).map(move => move.value));
  scores.set(key, value);
  return value;
}

function options(board, turn) {
  if (winner(board)) return [];
  const moves = [];
  for (let cell = 0; cell < board.length; cell++) {
    if (board[cell] === ".") moves.push({ cell, value: -score(play(board, cell, turn), other(turn)) || 0 });
  }
  return moves;
}
