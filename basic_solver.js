let recursionCount = 0;

function solveSudokuBasic(board, N) {
  recursionCount++;
  for (let row = 0; row < N; row++) {
    for (let col = 0; col < N; col++) {
      if (board[row][col] === 0) {
        for (let num = 1; num <= N; num++) {
          if (isValidMove(board, row, col, num, N)) {
            board[row][col] = num;

            if (solveSudokuBasic(board, N)) {
              return true;
            }

            board[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true; 
}

function isValidMove(board, row, col, num, N) {
  const BOX = Math.sqrt(N);

  for (let i = 0; i < N; i++) {
    if (board[row][i] === num || board[i][col] === num) {
      return false;
    }
  }

  const startRow = Math.floor(row / BOX) * BOX;
  const startCol = Math.floor(col / BOX) * BOX;

  for (let i = 0; i < BOX; i++) {
    for (let j = 0; j < BOX; j++) {
      if (board[startRow + i][startCol + j] === num) {
        return false;
      }
    }
  }

  return true;
}

function resetStats() {
  recursionCount = 0;
}

function getRecursionCount() {
  return recursionCount;
}

export default {
  solve: solveSudokuBasic,
  resetStats,
  getRecursionCount
};  