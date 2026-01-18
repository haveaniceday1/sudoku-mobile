import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'sudoku_games';

export type StoredGame = {
  id: string;
  difficulty: string;
  elapsedMs: number;
  finishedAt: number;
};

export async function loadGames(): Promise<StoredGame[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as StoredGame[];
  } catch (e) {
    console.warn('Не вдалося завантажити ігри', e);
    return [];
  }
}

export async function saveGame(game: StoredGame): Promise<void> {
  try {
    const prev = await loadGames();
    const next = [game, ...prev].slice(0, 200); // обмежимося останні 200
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
  } catch (e) {
    console.warn('Не вдалося зберегти гру', e);
  }
}

