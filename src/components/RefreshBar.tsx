import { RefreshCw, AlertCircle, Clock, Wifi, WifiOff } from 'lucide-react';
import { useWeather } from '../hooks/WeatherContext';

export default function RefreshBar() {
  const { loading, error, lastUpdated, isStale, refresh } = useWeather();

  const formatTime = (d: Date | null) => {
    if (!d) return '—';
    return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-white border-b border-stone-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs text-stone-500">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            Updated {formatTime(lastUpdated)}
          </span>
          {isStale && !loading && (
            <span className="flex items-center gap-1 text-amber-600 font-medium">
              <WifiOff className="w-3 h-3" />
              Stale data
            </span>
          )}
          {!isStale && !loading && (
            <span className="flex items-center gap-1 text-emerald-600">
              <Wifi className="w-3 h-3" />
              Live
            </span>
          )}
          {error && (
            <span className="flex items-center gap-1 text-red-600 font-medium" role="alert">
              <AlertCircle className="w-3 h-3" />
              {error}
            </span>
          )}
        </div>
        <button
          onClick={refresh}
          disabled={loading}
          className="flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-emerald-700 disabled:text-stone-300 disabled:cursor-wait transition-colors"
          aria-label="Refresh weather data"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>
    </div>
  );
}
