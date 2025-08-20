const board = document.getElementById("board");
const statusGame = document.getElementById("status");
const reset = document.getElementById("reset");

let currentPlayer = "X";
let gameActive = true;
let gameState = Array(9).fill("");

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function createBoard() {
  board.innerHTML = "";
  gameState = Array(9).fill("");
  gameActive = true;
  currentPlayer = "X";
  statusGame.textContent = `Vez de: ${currentPlayer}`;

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", handleCellClick);
    board.appendChild(cell);
  }
}

function handleCellClick(e) {
  const index = e.target.dataset.index;
  if (gameState[index] !== "" || !gameActive) return;

  gameState[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  e.target.classList.add(currentPlayer.toLowerCase());

  if (checkWin()) {
    statusGame.textContent = `Jogador ${currentPlayer} venceu!`;
    gameActive = false;
    return;
  }

  if (!gameState.includes("")) {
    statusGame.textContent = "Empate!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusGame.textContent = `Vez de: ${currentPlayer}`;
}

function checkWin() {
  //   return winningCombos.some(([a, b, c]) => {
  //     return (
  //       gameState[a] &&
  //       gameState[a] === gameState[b] &&
  //       gameState[a] === gameState[c]
  //     );
  //   });
  for (let i = 0; i < winningCombos.length; i++) {
    const combo = winningCombos[i];
    const a = combo[0];
    const b = combo[1];
    const c = combo[2];

    const valorA = gameState[a];
    const valorB = gameState[b];
    const valorC = gameState[c];

    if (valorA !== "" && valorA === valorB && valorA === valorC) {
      return true;
    }
  }
  return false;
}

reset.addEventListener("click", createBoard);

createBoard();
