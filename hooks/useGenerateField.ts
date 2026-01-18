import { useState, useEffect, useCallback, Dispatch, SetStateAction } from 'react';
import { fillSudoku } from '../utils/sudoku';
import { SudokuCell, buildPlayableGrid } from '../utils/sudokuGrid';

export function useGenerateField(initialDifficulty?: string) {
  const [grid, setGrid] = useState<SudokuCell[][]>([]);

  const generateField = useCallback((difficulty?: string) => {
    const newField: number[][] = Array(9)
      .fill(null)
      .map(() => Array(9).fill(0));

    if (fillSudoku(newField, 0, 0)) {
      const preparedGrid = buildPlayableGrid(newField, difficulty);
      setGrid(preparedGrid);
    } else {
      console.log('Помилка генерації');
    }
  }, []);

  useEffect(() => {
    generateField(initialDifficulty);
  }, [generateField, initialDifficulty]);

  return { grid, generateField, setGrid: setGrid as Dispatch<SetStateAction<SudokuCell[][]>> };
}
