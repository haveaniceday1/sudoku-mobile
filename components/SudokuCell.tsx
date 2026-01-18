import React, { memo } from 'react';
import { TouchableOpacity, Text, ViewStyle } from 'react-native';
import { SudokuCell } from '../utils/sudokuGrid';

type Props = {
  cell: SudokuCell;
  row: number;
  col: number;
  size: number;
  onPress: (row: number, col: number) => void;
};

function SudokuCellTile({ cell, row, col, size, onPress }: Props) {
  const borders: ViewStyle = {
    borderLeftWidth: col % 3 === 0 ? 2 : 0.5,
    borderTopWidth: row % 3 === 0 ? 2 : 0.5,
    borderRightWidth: col === 8 ? 2 : 0.5,
    borderBottomWidth: row === 8 ? 2 : 0.5,
  };

  const stateStyle: ViewStyle | undefined = cell.isInvalid
    ? { backgroundColor: '#fecdd3' }
    : cell.isActive
    ? { backgroundColor: '#bfdbfe' }
    : cell.isHighlighted
    ? { backgroundColor: '#e0f2fe' }
    : undefined;

  return (
    <TouchableOpacity
      className="items-center justify-center"
      style={[borders, stateStyle, { width: size, height: size }]}
      onPress={() => onPress(row, col)}
      activeOpacity={0.7}
    >
      <Text className="text-lg font-semibold text-slate-900 text-center w-full">
        {cell.isShown ? cell.realNumber : cell.userNumber ?? ''}
      </Text>
    </TouchableOpacity>
  );
}

export default memo(SudokuCellTile);

