const board = document.getElementById("board");
const status = document.getElementById("status");
let currentPlayer = "X";
let gameActive = true;
let cells = Array(9).fill("");
const winCombos = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function loadScores() {
  document.getElementById("xWins").textContent = localStorage.getItem("xWins") || 0;
  document.getElementById("oWins").textContent = localStorage.getItem("oWins") || 0;
  document.getElementById("draws").textContent = localStorage.getItem("draws") || 0;
}

function updateScore(winner) {
  const key = winner === "X" ? "xWins" : winner === "O" ? "oWins" : "draws";
  const current = parseInt(localStorage.getItem(key)) || 0;
  localStorage.setItem(key, current + 1);
  loadScores();
}

function createBoard() {
  board.innerHTML = "";
  cells = Array(9).fill("");
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell", "bg-gray-800", "rounded-lg", "flex", "items-center", "justify-center");
    cell.addEventListener("click", () => makeMove(i, cell));
    board.appendChild(cell);
  }
  status.textContent = `Current Turn: ${currentPlayer}`;
  gameActive = true;
}

function makeMove(index, cell) {
  if (!gameActive || cells[index]) return;

  cells[index] = currentPlayer;
  cell.textContent = currentPlayer;

  if (checkWinner(currentPlayer)) {
    status.textContent = `${currentPlayer} Wins!`;
    updateScore(currentPlayer);
    highlightWinner(currentPlayer);
    gameActive = false;
  } else if (!cells.includes("")) {
    status.textContent = "It's a Draw!";
    updateScore("Draw");
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    status.textContent = `Current Turn: ${currentPlayer}`;
  }
}

function checkWinner(player) {
  return winCombos.some(combo =>
    combo.every(index => cells[index] === player)
  );
}

function highlightWinner(player) {
  winCombos.forEach(combo => {
    if (combo.every(index => cells[index] === player)) {
      combo.forEach(index => {
        board.children[index].classList.add("winner");
      });
    }
  });
}

function resetGame() {
  currentPlayer = "X";
  createBoard();
}

loadScores();
createBoard();
