import { performance } from "perf_hooks";
import fs from "fs";

/**
 * Benchmark Sudoku solver
 * @param {Object} solver - solver module (basic ili advanced)
 * @param {number[][]} grid - sudoku grid
 * @param {number} N - dimenzija (npr. 9, 16, 25)
 * @param {string} puzzleName - naziv puzzla
 * @returns {Object} metrike
 */
export function benchmarkSolver(solver, grid, N, puzzleName = "Puzzle") {
  const board = grid.map(row => [...row]); // deep copy

  // Reset statistike solvera
  if (solver.resetStats) solver.resetStats();

  // Priprema za napredne metrike
  let maxDepth = 0;
  let currentDepth = 0;
  let rollbacks = 0;

  // Ako solver dopušta hookove za praćenje
  if (solver.setHooks) {
    solver.setHooks({
      onEnter: () => { currentDepth++; if (currentDepth > maxDepth) maxDepth = currentDepth; },
      onExit: () => { currentDepth--; },
      onRollback: () => { rollbacks++; }
    });
  }

  const start = performance.now();
  solver.solve(board, N);
  const end = performance.now();

  // Broj praznih ćelija
  const emptyCells = board.flat().filter(n => n === 0).length;

  return {
    puzzle: puzzleName,
    N,
    emptyCells,
    time: (end - start) / 1000,
    recursionCount: solver.getRecursionCount ? solver.getRecursionCount() : null
  };
}

/**
 * Export benchmark results to CSV
 * @param {Object[]} results - niz objekata benchmarka
 * @param {string} filePath - gdje spremiti CSV
 */
export function exportCSV(results, filePath = "benchmark.csv") {
  if (!results.length) return;

  const headers = Object.keys(results[0]).join(",");
  const lines = results.map(r => Object.values(r).join(","));
  const csv = [headers, ...lines].join("\n");

  fs.writeFileSync(filePath, csv, "utf-8");
  console.log(`✅ CSV spremljen u: ${filePath}`);
}
