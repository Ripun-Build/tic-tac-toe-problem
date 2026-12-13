const ui = Object.fromEntries([...document.querySelectorAll("[id]")].map(element => [element.id, element]));
let states = [];
const cells = Array.from({ length: 9 }, (_, cell) => {
  const button = document.createElement("button");
  button.type = "button";
  button.addEventListener("click", () => makeMove(cell));
  ui.board.append(button);
  return button;
});

function position() {
  return states[states.length - 1];
}

function record(cell) {
  const { board, turn } = position();
  states.push({ board: play(board, cell, turn), turn: other(turn) });
}

function computerTurn() {
  const { board, turn } = position();
  if (ui.mode.value === "analysis" || ui.mode.value === turn) return;
  const moves = options(board, turn);
  if (moves.length) {
    const best = moves.reduce((pick, move) => move.value > pick.value ? move : pick);
    record(best.cell);
  }
}

function makeMove(cell) {
  const { board } = position();
  if (board[cell] !== "." || winner(board)) return;
  record(cell);
  computerTurn();
  render();
}

function reset() {
  states = [{ board: EMPTY, turn: "X" }];
  computerTurn();
  render();
}

function render() {
  const { board, turn } = position();
  const won = winner(board);
  const full = !board.includes(".");
  cells.forEach((button, cell) => {
    const mark = board[cell];
    button.disabled = mark !== "." || Boolean(won) || full;
    button.textContent = mark === "." ? "" : mark;
    button.dataset.mark = mark;
    button.classList.toggle("winning", Boolean(won?.line.includes(cell)));
    button.setAttribute("aria-label", `Square ${cell + 1}, ${mark === "." ? "empty" : mark}`);
  });
  ui.status.textContent = won ? `${won.mark} wins.` : full ? "Draw." : `${turn} to move.`;
  ui.undo.disabled = states.length <= (ui.mode.value === "O" ? 2 : 1);
}

ui.mode.addEventListener("change", reset);
ui.reset.addEventListener("click", reset);
ui.undo.addEventListener("click", () => {
  states.pop();
  if (ui.mode.value !== "analysis" && position().turn !== ui.mode.value) states.pop();
  render();
});

reset();
