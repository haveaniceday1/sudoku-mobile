import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Difficulty: undefined;
  Game: { difficulty: string };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Difficulty'>;

const DIFFICULTIES = ['Легко', 'Середньо', 'Важко', 'Експерт'];

export default function DifficultyScreen() {
  const navigation = useNavigation<NavigationProp>();

  const handleSelectDifficulty = (difficulty: string) => {
    navigation.navigate('Game', { difficulty });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <Text style={styles.title}>Оберіть рівень складності</Text>
      {DIFFICULTIES.map((level) => (
        <TouchableOpacity
          key={level}
          style={styles.button}
          onPress={() => handleSelectDifficulty(level)}
        >
          <Text style={styles.buttonText}>{level}</Text>
        </TouchableOpacity>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  button: {
    width: '100%',
    padding: 15,
    backgroundColor: '#007AFF',
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

