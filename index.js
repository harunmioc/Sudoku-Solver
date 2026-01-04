import { hardSudokus } from "./data.js";
import basicSolver from "./basic_solver.js";
import advancedSolver from "./advanced_solver.js";
import { benchmarkSolver, exportCSV } from "./benchmark.js";
import sudokuGenerator from "./sudoku_generator.js"; 

console.log("START");/*
const results = [];

hardSudokus.forEach(puzzle => {
  const N = puzzle.grid.length;

  console.log("Solver test:", puzzle.name);

    results.push(benchmarkSolver(basicSolver, puzzle.grid, puzzle.grid.length, puzzle.name + " (basic)"));
    results.push(benchmarkSolver(advancedSolver, puzzle.grid, puzzle.grid.length, puzzle.name + " (advanced)"));
});

exportCSV(results, "sudoku_benchmark.csv");

const results16 = [];
for (let i = 1; i <= 10; i++) {
  const puzzle = sudokuGenerator.generateSudoku(16, 0.5); // medium težina
  console.log(`16x16 test puzzle #${i}`);

  results16.push(
    benchmarkSolver(basicSolver, puzzle, 16, `16x16 Puzzle #${i} (basic)`)
  );
  results16.push(
    benchmarkSolver(advancedSolver, puzzle, 16, `16x16 Puzzle #${i} (advanced)`)
  );
}

exportCSV(results16, "sudoku_benchmark_16x16.csv");
*/

// --- Benchmark 5 random 25x25 Sudoku table ---
const results25 = [];
for (let i = 1; i <= 100; i++) {
  const puzzle = sudokuGenerator.generateSudoku(16, 0.5); // medium težina
  console.log(`16x16 test puzzle #${i}`);

  results25.push(
    benchmarkSolver(basicSolver, puzzle, 16, `16x16 Puzzle #${i} (basic)`)
  );
  results25.push(
    benchmarkSolver(advancedSolver, puzzle, 16, `16x16 Puzzle #${i} (advanced)`)
  );
}

exportCSV(results25, "sudoku_benchmark_100.csv");
console.log("FINISHED ALL BENCHMARKS!");

