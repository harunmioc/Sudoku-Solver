let advRecursionCount = 0;

//function to get domains for all empty cells
function getDomains(board, N) {
  const BOX = Math.sqrt(N);
  const domains = Array.from({ length: N }, () => Array(N).fill(null));

  for (let row = 0; row < N; row++) {
    for (let col = 0; col < N; col++) {
      if (board[row][col] === 0) {
        const domain = [];
        for (let num = 1; num <= N; num++) {
          if (isValidMove(board, row, col, num, N)) {
            domain.push(num);
          }
        }
        domains[row][col] = domain;
      }
    }
  }
  return domains;
}

// MRV: find a cell with the minimum remaining values
function selectMRVCell(domains, board, N) {
  let min = Infinity;
  let selected = null;

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (board[r][c] === 0) {
        const size = domains[r][c].length;

        if (size < min) {
          min = size;
          selected = [r, c];

          if (size === 1) return selected;
        }
      }
    }
  }
  return selected;
}


// forward checking: update domains after assigning num to board[row][col]
function forwardCheck(board, domains, row, col, num, N) {
  const BOX = Math.sqrt(N);
  const modified = []; 

  function removeFromDomain(r, c) {
  if (!domains[r][c] || board[r][c] !== 0) return true;

  if (domains[r][c].includes(num)) {
    domains[r][c].splice(domains[r][c].indexOf(num), 1);
    modified.push([r, c, num]);

    if (domains[r][c].length === 0) return false;
  }
  return true;
}
    // row and column
  for (let i = 0; i < N; i++) {
    if (i !== col && !removeFromDomain(row, i)) return null;
    if (i !== row && !removeFromDomain(i, col)) return null;
  }

  // box
  const startRow = Math.floor(row / BOX) * BOX;
  const startCol = Math.floor(col / BOX) * BOX;

  for (let i = 0; i < BOX; i++) {
    for (let j = 0; j < BOX; j++) {
      const r = startRow + i;
      const c = startCol + j;
      if ((r !== row || c !== col) && !removeFromDomain(r, c)) return null;
    }
  }

  return modified;
}

// rollback function to restore domains
function rollback(domains, modified) {
  for (let [r, c, num] of modified) {
    if (!domains[r][c].includes(num)) {
      domains[r][c].push(num);
    }
  }
}

// function to sort domain values by LCV
// Sort domain values by LCV (least constraining value)
function sortDomainByLCV(board, domains, row, col, N) {
  const BOX = Math.sqrt(N);

  // Ako domen postoji
  if (!domains[row][col] || domains[row][col].length === 0) return [];

  return domains[row][col].slice().sort((a, b) => {
    const countConstraints = (num) => {
      let count = 0;

      // red i kolona
      for (let i = 0; i < N; i++) {
        if (board[row][i] === 0 && domains[row][i] && domains[row][i].includes(num)) count++;
        if (board[i][col] === 0 && domains[i][col] && domains[i][col].includes(num)) count++;
      }

      // box
      const startRow = Math.floor(row / BOX) * BOX;
      const startCol = Math.floor(col / BOX) * BOX;
      for (let i = 0; i < BOX; i++) {
        for (let j = 0; j < BOX; j++) {
          const r = startRow + i;
          const c = startCol + j;
          if ((r !== row || c !== col) && board[r][c] === 0 && domains[r][c] && domains[r][c].includes(num)) {
            count++;
          }
        }
      }

      return count; // što manji count, manje ograničava druge
    };

    return countConstraints(a) - countConstraints(b);
  });
}


function solveSudokuAdvanced(board, N, domains) {
    advRecursionCount++;

    if (!domains) domains = getDomains(board, N);

    const cell = selectMRVCell(domains, board, N);
    if (!cell) return true;

    const [row, col] = cell;
    let values = domains[row][col];
    
    if (values.length > 2) {
      values = sortDomainByLCV(board, domains, row, col, N);
    }

    for (let num of values) {
        board[row][col] = num;

        const modified = forwardCheck(board, domains, row, col, num, N);

        if (modified) {
            if (solveSudokuAdvanced(board, N, domains)) return true;
        }

        // rollback
        if (modified) rollback(domains, modified);

        board[row][col] = 0;
    }

    return false;
}

function resetStats() {
  advRecursionCount = 0;
}

function getRecursionCount() {
  return advRecursionCount;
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

export default {
  solve: solveSudokuAdvanced,
  resetStats,
  getRecursionCount
};
