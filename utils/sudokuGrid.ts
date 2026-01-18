export type SudokuCell = {
  realNumber: number;
  isShown: boolean;
  isHighlighted: boolean;
  isActive?: boolean;
  userNumber?: number;
  isInvalid?: boolean;
};

const visibleCellsByDifficulty: Record<string, number> = {
  Легко: 80,
  Середньо: 32,
  Важко: 26,
  Експерт: 22,
};

const getVisibleCount = (difficulty?: string) => {
  const fallback = 32;
  if (!difficulty) return fallback;
  return visibleCellsByDifficulty[difficulty] ?? fallback;
};

const shuffle = <T,>(array: T[]): T[] => [...array].sort(() => Math.random() - 0.5);

export const buildPlayableGrid = (field: number[][], difficulty?: string): SudokuCell[][] => {
  const visibleCount = Math.max(0, Math.min(81, getVisibleCount(difficulty)));
  const hideCount = 81 - visibleCount;

  const indices = shuffle(Array.from({ length: 81 }, (_, idx) => idx));
  const hideSet = new Set(indices.slice(0, hideCount));

  return field.map((row, rowIdx) =>
    row.map((value, colIdx) => {
      const linearIdx = rowIdx * 9 + colIdx;
      const isShown = !hideSet.has(linearIdx);

      return {
        realNumber: value,
        isShown,
        isHighlighted: false,
        isActive: false,
        userNumber: undefined,
        isInvalid: false,
      };
    }),
  );
};

export const applyUserMove = (
  grid: SudokuCell[][],
  rowIdx: number,
  colIdx: number,
  selectedNumber: number | null,
): SudokuCell[][] => {
  if (!grid.length || !grid[rowIdx]) return grid;

  const targetCell = grid[rowIdx][colIdx];
  const canAttempt = targetCell && !targetCell.isShown && selectedNumber !== null;
  const isCorrect = canAttempt && selectedNumber === targetCell.realNumber;
  const isInvalid = canAttempt && selectedNumber !== targetCell.realNumber;

  return grid.map((row, rIdx) =>
    row.map((cell, cIdx) => {
      const isSameRow = rIdx === rowIdx;
      const isSameCol = cIdx === colIdx;
      const isSameBlock =
        Math.floor(rIdx / 3) === Math.floor(rowIdx / 3) &&
        Math.floor(cIdx / 3) === Math.floor(colIdx / 3);
      const isTarget = isSameRow && isSameCol;

      const userNumber =
        isTarget && isCorrect
          ? selectedNumber
          : cell.userNumber;

      return {
        ...cell,
        userNumber,
        isHighlighted: isSameRow || isSameCol || isSameBlock,
        isActive: isTarget,
        isInvalid: isTarget ? isInvalid : false,
      };
    }),
  );
};

export const isGridSolved = (grid: SudokuCell[][]) =>
  grid.length === 9 &&
  grid.every((row) =>
    row.every((cell) => cell.isShown || cell.userNumber === cell.realNumber),
  );

