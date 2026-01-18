import React, { useCallback, useLayoutEffect, useMemo, useEffect } from 'react';
import { Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp, useIsFocused } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSudokuGame } from '../hooks/useSudokuGame';
import SudokuCellTile from '../components/SudokuCell';

import '../global.css'

type RootStackParamList = {
  Difficulty: undefined;
  Game: { difficulty: string };
  Result: { difficulty: string; elapsedMs: number };
};

type GameScreenRouteProp = RouteProp<RootStackParamList, 'Game'>;
type GameNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Game'>;

export default function GameScreen() {
  const route = useRoute<GameScreenRouteProp>();
  const { difficulty } = route.params || { difficulty: 'Легко' };
  const navigation = useNavigation<GameNavigationProp>();
  const isFocused = useIsFocused();

  const { grid, selectedNumber, selectNumber, handleCellPress, elapsedMs, completed, setPaused } =
    useSudokuGame(difficulty);

  const timeString = useMemo(() => {
    const totalSeconds = Math.floor(elapsedMs / 1000);
    const minutes = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  }, [elapsedMs]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: `Складність: ${difficulty}`,
      headerRight: () => (
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#0f172a' }}>
          {timeString}
        </Text>
      ),
    });
  }, [navigation, difficulty, timeString]);

  useEffect(() => {
    if (completed) {
      navigation.navigate('Result', { difficulty, elapsedMs });
    }
  }, [completed, navigation, difficulty, elapsedMs]);

  useEffect(() => {
    setPaused(!isFocused);
  }, [isFocused, setPaused]);

  const cellSize = useMemo(() => {
    const { width } = Dimensions.get('window');
    return Math.max(28, Math.floor(width / 9));
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-slate-100" edges={['left', 'right']}>
      {grid.length > 0 && (
        <View
          className="bg-white/90 shadow-sm self-center"
          style={{ width: cellSize * 9 }}
        >
          {grid.map((row, i) => (
            <View key={`row-${i}`} className="flex-row">
                {row.map((cell, j) => (
                  <SudokuCellTile
                    key={`cell-${i}-${j}`}
                    cell={cell}
                    row={i}
                    col={j}
                    size={cellSize}
                    onPress={handleCellPress}
                  />
                ))}
            </View>
          ))}
        </View>
      )}

      <View className="mt-6 flex-row flex-wrap justify-center gap-2">
        {Array.from({ length: 9 }, (_, idx) => idx + 1).map((num) => {
          const isSelected = selectedNumber === num;
          return (
            <TouchableOpacity
              key={num}
              className={`rounded-xl px-3.5 py-3 ${isSelected ? 'bg-blue-600' : 'bg-slate-200'}`}
              onPress={() => selectNumber(num)}
              activeOpacity={0.8}
            >
              <Text
                className={`text-base font-semibold ${
                  isSelected ? 'text-white' : 'text-slate-900'
                }`}
              >
                {num}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

