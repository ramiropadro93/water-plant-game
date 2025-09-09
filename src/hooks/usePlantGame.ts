'use client';

import { useState, useEffect, useCallback } from 'react';
import { PlantState, PlantHealthStatus, WaterLog, GameStats, PersistedState, DailyRecord } from '@/types/game';
import { loadFromStorage, saveToStorage, removeFromStorage, getDayKey } from '@/lib/storage';

const PLANT_KEY = 'water-plant-game-data';
const TARGET_GLASSES = 8; // 8 vasos de agua por día (2 litros)

export const usePlantGame = () => {
  const [plant, setPlant] = useState<PlantState>(() => {
    const fallback: PlantState = {
      id: '1',
      name: 'Planta de la Hidratación',
      healthLevel: 24,
      lastWatered: new Date(),
      dailyWaterIntake: 0,
      totalWaterIntake: 0,
      isAlive: true,
      daysWithoutWater: 0,
    };
    const saved = loadFromStorage<PersistedState>(PLANT_KEY, { plant: fallback, history: {} });
    return {
      ...saved.plant,
      lastWatered: new Date(saved.plant.lastWatered),
    };
  });

  const [currentTime, setCurrentTime] = useState(new Date());
  const [waterLogs, setWaterLogs] = useState<WaterLog[]>([]);
  const [history, setHistory] = useState<Record<string, DailyRecord>>(() => {
    const saved = loadFromStorage<PersistedState>(PLANT_KEY, { plant, history: {} });
    return saved.history || {};
  });

  // Actualizar tiempo cada segundo
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Cargar logs de agua desde localStorage
  useEffect(() => {
    const savedLogs = loadFromStorage<WaterLog[]>(`${PLANT_KEY}-logs`, []);
    setWaterLogs(savedLogs);
  }, []);

  // Guardar estado de la planta en localStorage
  useEffect(() => {
    const payload: PersistedState = { plant, history };
    saveToStorage(PLANT_KEY, payload);
  }, [plant, history]);

  // Guardar logs de agua en localStorage
  useEffect(() => {
    saveToStorage(`${PLANT_KEY}-logs`, waterLogs);
  }, [waterLogs]);

  // Calcular estado de salud de la planta
  const getPlantHealthStatus = useCallback((healthLevel: number): PlantHealthStatus => {
    const missingGlasses = 24 - healthLevel;
    
    if (missingGlasses <= 5) return 'healthy';
    if (missingGlasses <= 10) return 'slightly_dry';
    if (missingGlasses <= 15) return 'dry';
    if (missingGlasses <= 20) return 'urgent';
    if (missingGlasses <= 24) return 'dying';
    return 'dead';
  }, []);

  // Actualizar salud de la planta basada en el tiempo
  const updatePlantHealth = useCallback(() => {
    const now = new Date();
    const todayKey = getDayKey(now);
    const lastWatered = new Date(plant.lastWatered);
    const lastKey = getDayKey(lastWatered);

    // Calcular días consecutivos sin agua usando history
    let daysWithout = 0;
    if (todayKey !== lastKey) {
      // contar días desde ayer hacia atrás hasta encontrar día con agua o detener a 3
      const iter = new Date(now);
      for (let i = 0; i < 3; i++) {
        iter.setDate(iter.getDate() - (i === 0 ? 1 : 1));
        const key = getDayKey(iter);
        const rec = history[key];
        if (rec && rec.totalGlasses > 0) break;
        daysWithout += 1;
      }
    }

    const healthLoss = Math.min(daysWithout * 8, 24);
    const newHealthLevel = Math.max(0, plant.healthLevel - healthLoss);
    const isAlive = newHealthLevel > 0 && daysWithout < 3;

    setPlant(prev => ({
      ...prev,
      healthLevel: newHealthLevel,
      isAlive,
      daysWithoutWater: daysWithout,
    }));
  }, [plant.lastWatered, plant.healthLevel, history]);

  // Agregar vasos de agua
  const addWater = useCallback((glasses: number) => {
    const now = new Date();
    const todayKey = getDayKey(now);
    const lastWateredDate = new Date(plant.lastWatered);
    const lastKey = getDayKey(lastWateredDate);

    // Si es un nuevo día, resetear el contador diario
    const isNewDay = todayKey !== lastKey;

    const newHealthLevel = Math.min(24, plant.healthLevel + glasses);
    const newDailyIntake = isNewDay ? glasses : plant.dailyWaterIntake + glasses;
    
    const newLog: WaterLog = {
      id: Date.now().toString(),
      dateKey: todayKey,
      glasses,
      timestamp: now.toISOString(),
    };

    setPlant(prev => ({
      ...prev,
      healthLevel: newHealthLevel,
      dailyWaterIntake: newDailyIntake,
      totalWaterIntake: prev.totalWaterIntake + glasses,
      lastWatered: now,
      isAlive: newHealthLevel > 0,
      daysWithoutWater: 0,
    }));

    setWaterLogs(prev => [newLog, ...prev]);
    setHistory(prev => {
      const existing = prev[todayKey]?.totalGlasses ?? 0;
      return {
        ...prev,
        [todayKey]: { dateKey: todayKey, totalGlasses: existing + glasses },
      };
    });
  }, [plant.healthLevel, plant.dailyWaterIntake, plant.lastWatered]);

  // Obtener estadísticas del juego
  const getGameStats = useCallback((): GameStats => {
    const plantStatus = getPlantHealthStatus(plant.healthLevel);
    const daysAlive = Math.floor((currentTime.getTime() - new Date(plant.lastWatered).getTime()) / (1000 * 60 * 60 * 24)) + 1;
    
    return {
      totalGlassesToday: plant.dailyWaterIntake,
      targetGlasses: TARGET_GLASSES,
      currentTime,
      plantStatus,
      daysAlive,
    };
  }, [plant.healthLevel, plant.dailyWaterIntake, plant.lastWatered, currentTime, getPlantHealthStatus]);

  // Resetear juego
  const resetGame = useCallback(() => {
    const newPlant: PlantState = {
      id: '1',
      name: 'Planta de la Hidratación',
      healthLevel: 24,
      lastWatered: new Date(),
      dailyWaterIntake: 0,
      totalWaterIntake: 0,
      isAlive: true,
      daysWithoutWater: 0,
    };
    
    setPlant(newPlant);
    setWaterLogs([]);
    setHistory({});
    
    removeFromStorage(PLANT_KEY);
    removeFromStorage(`${PLANT_KEY}-logs`);
  }, []);

  // Actualizar salud de la planta periódicamente
  useEffect(() => {
    updatePlantHealth();
  }, [updatePlantHealth]);

  return {
    plant,
    currentTime,
    waterLogs,
    addWater,
    getGameStats,
    resetGame,
    getPlantHealthStatus,
  };
};
