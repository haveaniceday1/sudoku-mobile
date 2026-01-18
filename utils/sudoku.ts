export const CANDIDATES = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const isValid = (field: number[][], row: number, col: number, num: number) => {
  for (let i = 0; i < 9; i++) {
    if (field[row][i] === num || field[i][col] === num) return false;
  }

  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;
  
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (field[startRow + i][startCol + j] === num) return false;
    }
  }

  return true;
};

export const fillSudoku = (field: number[][], row: number, col: number): boolean => {
  if (col === 9) {
    row++;
    col = 0;
  }

  if (row === 9) return true;

  const shuffled = [...CANDIDATES].sort(() => Math.random() - 0.5);

  for (const num of shuffled) {
    if (isValid(field, row, col, num)) {
      field[row][col] = num;

      if (fillSudoku(field, row, col + 1)) {
        return true;
      }

      field[row][col] = 0;
    }
  }

  return false;
};

