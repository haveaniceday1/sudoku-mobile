import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';

type RootStackParamList = {
  Result: { difficulty: string; elapsedMs: number };
};

type ResultRoute = RouteProp<RootStackParamList, 'Result'>;

export default function ResultScreen() {
  const route = useRoute<ResultRoute>();
  const navigation = useNavigation();
  const { difficulty, elapsedMs } = route.params ?? { difficulty: '—', elapsedMs: 0 };

  const timeString = useMemo(() => {
    const totalSeconds = Math.floor(elapsedMs / 1000);
    const minutes = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  }, [elapsedMs]);

  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-slate-100 px-6" edges={['top', 'left', 'right']}>
      <View className="w-full max-w-md rounded-2xl bg-white p-6 shadow-md">
        <Text className="text-2xl font-bold text-slate-900 mb-4 text-center">Результат гри</Text>
        <View className="flex-row justify-between mb-3">
          <Text className="text-lg text-slate-700">Складність</Text>
          <Text className="text-lg font-semibold text-slate-900">{difficulty}</Text>
        </View>
        <View className="flex-row justify-between mb-6">
          <Text className="text-lg text-slate-700">Час</Text>
          <Text className="text-lg font-semibold text-slate-900">{timeString}</Text>
        </View>

        <TouchableOpacity
          className="rounded-xl bg-blue-600 py-3 items-center"
          onPress={() => navigation.navigate('Game' as never)}
        >
          <Text className="text-white text-base font-semibold">Нова гра</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}


