import { MapPin, Calendar, Star } from 'lucide-react';
import { useWeather } from '../hooks/WeatherContext';

const ratingColors = {
  poor: 'bg-red-100 text-red-800 border-red-200',
  fair: 'bg-amber-100 text-amber-800 border-amber-200',
  good: 'bg-lime-100 text-lime-800 border-lime-200',
  excellent: 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

export default function Header() {
  const { data, loading } = useWeather();

  // Fallback while loading
  const conditions = data?.currentConditions ?? {
    date: 'Loading...',
    overallRating: 'fair' as const,
    overallRatingScore: 0,
    season: '',
    seasonNote: '',
  };

  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900">
      {/* Textured overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase">
                Daily Foraging Report
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-2">
              Porcini Forecast
            </h1>
            <p className="text-xl sm:text-2xl text-stone-300 font-light mb-4">
              Adelaide Hills, South Australia
            </p>
            <div className="flex flex-wrap items-center gap-4 text-stone-400 text-sm">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {conditions.date}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                Mt Lofty Ranges · 300–520m elevation
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-3 shrink-0">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full border font-semibold text-sm ${ratingColors[conditions.overallRating]}`}
            >
              <Star className="w-4 h-4 fill-current" />
              <span className="capitalize">{loading ? 'Loading...' : `${conditions.overallRating} Conditions`}</span>
            </div>
            <div className="text-right">
              <div className="text-5xl font-bold text-white">
                {loading ? '—' : conditions.overallRatingScore}
                <span className="text-2xl text-stone-400 font-normal">/100</span>
              </div>
              <div className="text-stone-400 text-sm mt-1">Foraging Index</div>
            </div>
            <div className="w-full sm:w-48 bg-stone-700 rounded-full h-2 mt-1">
              <div
                className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-2 rounded-full transition-all duration-700"
                style={{ width: `${conditions.overallRatingScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* Season banner */}
        <div className="mt-8 p-4 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 shrink-0" />
            <div>
              <span className="text-emerald-400 font-semibold text-sm">{conditions.season}</span>
              <p className="text-stone-300 text-sm mt-1 leading-relaxed">{conditions.seasonNote}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
