import { createContext, useContext, type ReactNode } from 'react';
import { useWeatherData, type WeatherState } from '../hooks/useWeatherData';

interface WeatherContextValue extends WeatherState {
  refresh: () => void;
}

const WeatherContext = createContext<WeatherContextValue | null>(null);

export function WeatherProvider({ children }: { children: ReactNode }) {
  const weather = useWeatherData();
  return (
    <WeatherContext.Provider value={weather}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather(): WeatherContextValue {
  const ctx = useContext(WeatherContext);
  if (!ctx) throw new Error('useWeather must be used within a WeatherProvider');
  return ctx;
}
