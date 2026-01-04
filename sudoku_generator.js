// sudokuGenerator.js
/**
 * Brzi generator Sudoku table (validan, medium težina)
 * Radi za N = 9, 16, 25
 */

function generateEmptyBoard(N) {
  return Array.from({ length: N }, () => Array(N).fill(0));
}

// Provjera da li je move validan
function isValidMove(board, row, col, num, N) {
  const BOX = Math.sqrt(N);

  for (let i = 0; i < N; i++) {
    if (board[row][i] === num || board[i][col] === num) return false;
  }

  const startRow = Math.floor(row / BOX) * BOX;
  const startCol = Math.floor(col / BOX) * BOX;

  for (let i = 0; i < BOX; i++) {
    for (let j = 0; j < BOX; j++) {
      if (board[startRow + i][startCol + j] === num) return false;
    }
  }

  return true;
}

// Shuffle array (Fisher-Yates)
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Brzi generator validnog Sudoku rješenja (pattern-based + shuffle)
function generateFullSolution(N) {
  const BOX = Math.sqrt(N);
  const board = generateEmptyBoard(N);
  const numbers = Array.from({ length: N }, (_, i) => i + 1);

  // Napravi "base pattern" koji je validan
  function pattern(r, c) {
    return (BOX * (r % BOX) + Math.floor(r / BOX) + c) % N;
  }

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      board[r][c] = numbers[pattern(r, c)];
    }
  }

  // Sada randomizuj: shuffle redove unutar boxa i kolone unutar boxa
  const shuffleArray = (arr) => {
    let copy = arr.slice();
    shuffle(copy);
    return copy;
  };

  // shuffle rows within each box
  for (let boxRow = 0; boxRow < BOX; boxRow++) {
    const rows = Array.from({ length: BOX }, (_, i) => boxRow * BOX + i);
    const shuffledRows = shuffleArray(rows);
    for (let i = 0; i < BOX; i++) {
      if (rows[i] !== shuffledRows[i]) {
        [board[rows[i]], board[shuffledRows[i]]] = [board[shuffledRows[i]], board[rows[i]]];
      }
    }
  }

  // shuffle columns within each box
  for (let boxCol = 0; boxCol < BOX; boxCol++) {
    const cols = Array.from({ length: BOX }, (_, i) => boxCol * BOX + i);
    const shuffledCols = shuffleArray(cols);
    for (let i = 0; i < BOX; i++) {
      if (cols[i] !== shuffledCols[i]) {
        for (let r = 0; r < N; r++) {
          [board[r][cols[i]], board[r][shuffledCols[i]]] = [board[r][shuffledCols[i]], board[r][cols[i]]];
        }
      }
    }
  }

  return board;
}

// Uklanjanje polja za medium težinu
function removeCells(board, removePercentage = 0.5) {
  const N = board.length;
  const totalCells = N * N;
  const cellsToRemove = Math.floor(totalCells * removePercentage);

  let removed = 0;
  const positions = [];
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      positions.push([r, c]);
    }
  }

  shuffle(positions);

  for (let i = 0; i < cellsToRemove; i++) {
    const [r, c] = positions[i];
    board[r][c] = 0;
    removed++;
  }

  return board;
}

// Full generator: vraća medium Sudoku
function generateSudoku(N = 9, removePercentage = 0.5) {
  const full = generateFullSolution(N);
  const puzzle = removeCells(full.map(row => [...row]), removePercentage);
  return puzzle;
}

// Export
export default {
  generateEmptyBoard,
  generateFullSolution,
  removeCells,
  generateSudoku,
  isValidMove,
  shuffle
};
