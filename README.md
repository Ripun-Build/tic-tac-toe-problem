# Tic-Tac-Toe Problem: Minimax Search

This project plays and analyzes **Tic-Tac-Toe** using **minimax**. It comes in
two versions:

| Version | File | Purpose |
|---|---|---|
| Terminal | [`tic_tac_toe.py`](tic_tac_toe.py) | Play the computer or analyze both sides on a numbered board |
| Browser game | [`docs/`](docs/) | Play a friend on the same device or face the computer as X or O |

**Live demo:** [Play Tic-Tac-Toe](https://ripun-build.github.io/tic-tac-toe-problem/)

**Local demo:** Open `docs/index.html` in your browser.

---

## Problem Statement

Two players, **X** and **O**, alternate marking empty squares on a **3 × 3**
board. X starts. The first player to fill a row, column, or diagonal with
their mark wins. A full board with no winner is a draw.

## AI Formulation: Adversarial Search

| Component | Definition |
|---|---|
| **State** | The nine squares and the player whose turn it is |
| **Initial state** | Empty board with X to move |
| **Actions** | Mark any empty square with the current player's symbol |
| **Transition** | Apply the mark and pass the turn |
| **Terminal state** | Three matching marks in a line or a full board |
| **Utility** | Win = 1, draw = 0, loss = −1 from the current player's perspective |

## Algorithm: Minimax Search

```text
score(board, player):
    if the game is over:
        return the outcome from player's perspective
    if the position is cached:
        return the cached score
    for each empty square:
        next = board with player's mark in that square
        move_score = -score(next, opponent)
    cache and return the highest move score
```

The solver negates the opponent's score because an opponent's win is a loss
for the current player. It treats every move with the highest score as optimal.
Moves with the same outcome are tied even if they end the game on different turns.

### Complexity

- **Time:** `O(S × 9)` in terms of the number of reachable states `S`, with at most nine legal choices per state and constant-size board checks.
- **Space:** `O(S)` for the score cache, plus a recursion stack of at most nine moves.

---

## 1. Terminal Version

### Run

```bash
python3 tic_tac_toe.py
```

The solver uses only the Python standard library. Type an empty square number
from 1 to 9 and press Enter. Type `?` to compare all available moves or `q`
to end the session.

### Options

1. Play the computer as X.
2. Play the computer as O.
3. Analyze both sides by choosing moves for X and O.

### Sample Output (X can win immediately)

```text
+---+---+---+
| X | X | 3 |
+---+---+---+
| O | O | 6 |
+---+---+---+
| 7 | 8 | 9 |
+---+---+---+
X to move. Best guaranteed result: Win.
Optimal squares: 3
```

### Sample Analysis

```text
  3: Win (optimal)
  6: Draw
  7: Loss
  8: Loss
  9: Loss
```

---

## 2. Browser Game

Open the [live game](https://ripun-build.github.io/tic-tac-toe-problem/),
or open `docs/index.html` in a browser.

- Pick **Two players** to share the board, or play the computer as **X** or **O**.
- Select an empty square to place your mark. The status above the board shows
  whose turn it is and announces the result when the game ends.
- Use **Undo** to return to your previous turn or **New game** to reset the board.

The computer uses the same minimax scoring as the terminal solver.

---

## Results

| Position | Player to move | Best result | Optimal squares |
|---|---|---|---|
| Empty board | X | Draw | All nine squares |
| `X X . / O O . / . . .` | X | Win | 3 |
| `X X . / . O . / . . .` | O | Draw | 3 |

With optimal play on both sides, a game starting from the empty board ends in a draw.

## Project Structure

```text
tic-tac-toe-problem/
├── tic_tac_toe.py
├── docs/
│   ├── index.html
│   ├── style.css
│   ├── solver.js
│   └── app.js
└── README.md
```
