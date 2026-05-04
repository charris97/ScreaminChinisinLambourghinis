import { useState, useEffect, useCallback, useRef } from 'react';
import {
  generateWeatherData,
  fetchLatestSnapshot,
  saveSnapshot,
  type WeatherData,
} from '../lib/weather-service';

const REFRESH_INTERVAL_MS = 15 * 60 * 1000; // 15 minutes
const STALE_THRESHOLD_MS = 30 * 60 * 1000; // 30 minutes

export interface WeatherState {
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  isStale: boolean;
  refreshCount: number;
}

export function useWeatherData() {
  const [state, setState] = useState<WeatherState>({
    data: null,
    loading: true,
    error: null,
    lastUpdated: null,
    isStale: false,
    refreshCount: 0,
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isRefreshingRef = useRef(false);

  const loadData = useCallback(async (forceRefresh = false) => {
    if (isRefreshingRef.current) return;
    isRefreshingRef.current = true;

    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      // Try cached snapshot first (unless force refresh)
      let data: WeatherData | null = null;

      if (!forceRefresh) {
        try {
          data = await fetchLatestSnapshot();
        } catch {
          // Cache read failed — generate fresh data
        }
      }

      if (!data) {
        data = generateWeatherData(new Date());
        // Persist to Supabase in the background
        saveSnapshot(data).catch(() => {
          // Persistence failure is non-critical
        });
      }

      setState({
        data,
        loading: false,
        error: null,
        lastUpdated: data.lastUpdated,
        isStale: false,
        refreshCount: 0,
      });
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : 'Failed to load weather data',
      }));
    } finally {
      isRefreshingRef.current = false;
    }
  }, []);

  // Manual refresh
  const refresh = useCallback(() => {
    loadData(true);
  }, [loadData]);

  // Initial load
  useEffect(() => {
    loadData();
  }, [loadData]);

  // Auto-refresh interval
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setState((prev) => {
        if (!prev.lastUpdated) return prev;
        const age = Date.now() - prev.lastUpdated.getTime();
        if (age > STALE_THRESHOLD_MS) {
          // Mark as stale and trigger refresh
          loadData(true);
          return { ...prev, isStale: true };
        }
        return { ...prev, isStale: age > REFRESH_INTERVAL_MS };
      });
    }, 60 * 1000); // Check every minute

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [loadData]);

  return {
    ...state,
    refresh,
  };
}
