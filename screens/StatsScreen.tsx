import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { View, Text, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { loadGames, StoredGame } from '../utils/storage';

const formatTime = (elapsedMs: number) => {
  const totalSeconds = Math.floor(elapsedMs / 1000);
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
};

export default function StatsScreen() {
  const [games, setGames] = useState<StoredGame[]>([]);

  const refresh = useCallback(() => {
    loadGames().then(setGames);
  }, []);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  useEffect(() => {
    refresh();
  }, [refresh]);

  const totals = useMemo(() => {
    const played = games.length;
    const best = games.reduce<number | null>((acc, g) => {
      if (acc === null) return g.elapsedMs;
      return Math.min(acc, g.elapsedMs);
    }, null);
    const byDifficulty = games.reduce<Record<string, { played: number; best: number | null }>>(
      (acc, g) => {
        const prev = acc[g.difficulty] ?? { played: 0, best: null };
        acc[g.difficulty] = {
          played: prev.played + 1,
          best: prev.best === null ? g.elapsedMs : Math.min(prev.best, g.elapsedMs),
        };
        return acc;
      },
      {},
    );
    return { played, best, byDifficulty };
  }, [games]);

  return (
    <SafeAreaView className="flex-1 bg-slate-100 px-4 py-4">
      <Text className="text-2xl font-bold text-slate-900 mb-4 text-center">Статистика ігор</Text>

      <View className="rounded-xl bg-white p-4 shadow-sm mb-4">
        <Text className="text-lg text-slate-700 mb-2">Всього ігор: {totals.played}</Text>
        <Text className="text-lg text-slate-700 mb-2">
          Найкращий час: {totals.best !== null ? formatTime(totals.best) : '--:--'}
        </Text>
        <Text className="text-lg text-slate-700 mb-2">По складностях:</Text>
        {Object.entries(totals.byDifficulty).map(([diff, data]) => (
          <Text key={diff} className="text-sm text-slate-600">
            {diff}: {data.played} ігор, кращий {data.best !== null ? formatTime(data.best) : '--:--'}
          </Text>
        ))}
      </View>

      <Text className="text-lg font-semibold text-slate-900 mb-2">Останні ігри</Text>
      <FlatList
        data={games}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="flex-row justify-between items-center bg-white rounded-lg px-3 py-2 mb-2 shadow-sm">
            <View>
              <Text className="text-sm text-slate-700">{item.difficulty}</Text>
              <Text className="text-xs text-slate-500">
                {new Date(item.finishedAt).toLocaleString()}
              </Text>
            </View>
            <Text className="text-base font-semibold text-slate-900">{formatTime(item.elapsedMs)}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text className="text-center text-slate-500 mt-4">Поки що немає ігор</Text>
        }
      />
    </SafeAreaView>
  );
}

