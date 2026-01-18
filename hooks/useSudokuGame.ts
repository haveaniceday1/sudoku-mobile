import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { applyUserMove, isGridSolved } from '../utils/sudokuGrid';
import { saveGame } from '../utils/storage';
import { useGenerateField } from './useGenerateField';

export function useSudokuGame(difficulty?: string) {
  const { grid, setGrid, generateField } = useGenerateField(difficulty);
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const startedAt = useRef<number>(Date.now());
  const lastSavedId = useRef<string | null>(null);
  const pausedAccumRef = useRef(0);
  const pauseStartedAt = useRef<number | null>(null);

  const tickInterval = useMemo(() => 1000, []);

  const computeElapsed = useCallback((now: number = Date.now()) => {
    const pausedOffset =
      pausedAccumRef.current + (pauseStartedAt.current ? now - pauseStartedAt.current : 0);
    return Math.max(0, now - startedAt.current - pausedOffset);
  }, []);

  const updateElapsed = useCallback(() => {
    setElapsedMs(computeElapsed());
  }, [computeElapsed]);

  const selectNumber = useCallback((num: number | null) => {
    setSelectedNumber(num);
  }, []);

  const setPaused = useCallback(
    (paused: boolean) => {
      if (completed) return;
      if (paused) {
        if (!pauseStartedAt.current) {
          pauseStartedAt.current = Date.now();
        }
        setIsPaused(true);
        updateElapsed();
      } else {
        if (pauseStartedAt.current) {
          pausedAccumRef.current += Date.now() - pauseStartedAt.current;
          pauseStartedAt.current = null;
        }
        setIsPaused(false);
        updateElapsed();
      }
    },
    [completed, updateElapsed],
  );

  const handleCellPress = useCallback(
    (rowIdx: number, colIdx: number) => {
      setGrid((prev) => {
        const next = applyUserMove(prev, rowIdx, colIdx, selectedNumber);
        const solved = isGridSolved(next);

        if (solved && !completed) {
          const finished = Date.now();
          const elapsed = computeElapsed(finished);
          setCompleted(true);
          setElapsedMs(elapsed);
          lastSavedId.current = `${finished}-${rowIdx}-${colIdx}`;
        }

        return next;
      });
    },
    [selectedNumber, setGrid, completed, computeElapsed],
  );

  const regenerate = useCallback(() => {
    setSelectedNumber(null);
    setCompleted(false);
    startedAt.current = Date.now();
    pausedAccumRef.current = 0;
    pauseStartedAt.current = null;
    setIsPaused(false);
    setElapsedMs(0);
    generateField(difficulty);
  }, [difficulty, generateField]);

  useEffect(() => {
    startedAt.current = Date.now();
    setElapsedMs(0);
    setCompleted(false);
    pausedAccumRef.current = 0;
    pauseStartedAt.current = null;
    setIsPaused(false);
    lastSavedId.current = null;
  }, [difficulty]);

  useEffect(() => {
    if (completed || isPaused) return;
    const id = setInterval(() => {
      updateElapsed();
    }, tickInterval);
    return () => clearInterval(id);
  }, [completed, tickInterval, isPaused, updateElapsed]);

  useEffect(() => {
    updateElapsed();
  }, [updateElapsed, isPaused]);

  useEffect(() => {
    const handleAppStateChange = (nextState: AppStateStatus) => {
      const becomingActive = nextState === 'active';
      setPaused(!becomingActive);
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription.remove();
  }, [setPaused]);

  useEffect(() => {
    if (!completed || !lastSavedId.current) return;
    const finishedAt = Date.now();
    saveGame({
      id: lastSavedId.current,
      difficulty: difficulty ?? '—',
      elapsedMs,
      finishedAt,
    });
  }, [completed, elapsedMs, difficulty]);

  return {
    grid,
    selectedNumber,
    selectNumber,
    handleCellPress,
    regenerate,
    setSelectedNumber,
    setGrid,
    elapsedMs,
    completed,
    setPaused,
  } as const;
}

