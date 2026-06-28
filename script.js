// Simple two-player Tic Tac Toe.
// Assumptions: local hot-seat play (two humans alternating on one device),
// X always goes first, no AI opponent. Kept intentionally minimal.

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const cells = Array.from(document.querySelectorAll('.cell'));

let board;
let currentPlayer;
let gameOver;

function startGame() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameOver = false;

  cells.forEach((cell) => {
    cell.textContent = '';
    cell.disabled = false;
    cell.classList.remove('x', 'o', 'win');
  });

  statusEl.textContent = `Player ${currentPlayer}'s turn`;
}

function getWinningLine() {
  return WINNING_LINES.find(
    ([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]
  );
}

function handleMove(index) {
  if (gameOver || board[index]) return;

  board[index] = currentPlayer;
  const cell = cells[index];
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.disabled = true;

  const winningLine = getWinningLine();
  if (winningLine) {
    gameOver = true;
    statusEl.textContent = `Player ${currentPlayer} wins!`;
    winningLine.forEach((i) => cells[i].classList.add('win'));
    cells.forEach((c) => (c.disabled = true));
    return;
  }

  if (board.every((value) => value !== '')) {
    gameOver = true;
    statusEl.textContent = "It's a draw!";
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusEl.textContent = `Player ${currentPlayer}'s turn`;
}

boardEl.addEventListener('click', (event) => {
  const cell = event.target.closest('.cell');
  if (!cell) return;
  handleMove(Number(cell.dataset.index));
});

resetBtn.addEventListener('click', startGame);

startGame();
