import {
  Thermometer,
  Droplets,
  Wind,
  Eye,
  Gauge,
  Cloud,
  Sun,
  Sunrise,
  ArrowUp,
  ArrowDown,
  Minus,
} from 'lucide-react';
import { useWeather } from '../hooks/WeatherContext';

const pressureTrendIcon = {
  rising: <ArrowUp className="w-3.5 h-3.5 text-emerald-500" />,
  falling: <ArrowDown className="w-3.5 h-3.5 text-red-500" />,
  steady: <Minus className="w-3.5 h-3.5 text-stone-400" />,
};

const ratingConfig = {
  poor: { label: 'Poor', bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', dot: 'bg-red-500' },
  fair: { label: 'Fair', bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', dot: 'bg-amber-500' },
  good: { label: 'Good', bg: 'bg-lime-50', border: 'border-lime-200', text: 'text-lime-700', dot: 'bg-lime-500' },
  excellent: { label: 'Excellent', bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', dot: 'bg-emerald-500' },
};

const qualityConfig = {
  best: { label: 'Best', bg: 'bg-emerald-500', text: 'text-emerald-700' },
  good: { label: 'Good', bg: 'bg-lime-400', text: 'text-lime-700' },
  fair: { label: 'Fair', bg: 'bg-amber-400', text: 'text-amber-700' },
  poor: { label: 'Poor', bg: 'bg-red-400', text: 'text-red-700' },
};

export default function WeatherAnalysis() {
  const { data, loading } = useWeather();

  if (loading && !data) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8 text-center">
          <div className="animate-pulse text-stone-400 text-sm">Loading weather data...</div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8 text-center">
          <div className="text-red-500 text-sm">Unable to load weather data. Please try refreshing.</div>
        </div>
      </div>
    );
  }

  const { currentConditions, recentRainfall, rainfallHistory, forecast, microclimateZones, hourlyForecast } = data;
  const maxRainfall = Math.max(...rainfallHistory.map((d) => d.rainfall), 1);

  return (
    <div className="space-y-6">
      {/* Current conditions header */}
      <div>
        <h2 className="text-lg font-bold text-stone-800 tracking-tight mb-1">Regional Weather Analysis</h2>
        <p className="text-sm text-stone-500">
          Comprehensive conditions across the Adelaide Hills foraging region — {currentConditions.date}
        </p>
      </div>

      {/* Primary metrics */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
        <h3 className="text-sm font-bold text-stone-700 mb-4">Current Observations — Mount Lofty Summit (710m)</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            {
              icon: <Thermometer className="w-4 h-4" />,
              label: 'Air Temperature',
              value: `${currentConditions.airTemp}°C`,
              sub: `Feels like ${currentConditions.airTemp - 3}°C with wind chill`,
              good: true,
            },
            {
              icon: <Droplets className="w-4 h-4" />,
              label: 'Relative Humidity',
              value: `${currentConditions.humidity}%`,
              sub: `Dew point: ${currentConditions.dewPoint}°C`,
              good: currentConditions.humidity >= 65,
            },
            {
              icon: <Thermometer className="w-4 h-4" />,
              label: 'Soil Temperature',
              value: `${currentConditions.soilTempLow}–${currentConditions.soilTempHigh}°C`,
              sub: 'Ideal range: 10–15°C',
              good: currentConditions.soilTempHigh <= 15,
            },
            {
              icon: <Wind className="w-4 h-4" />,
              label: 'Wind',
              value: `${currentConditions.windSpeed} km/h ${currentConditions.windDirection}`,
              sub: currentConditions.windSpeed < 15 ? 'Light breeze — favourable' : 'Moderate wind',
              good: currentConditions.windSpeed < 20,
            },
            {
              icon: <Gauge className="w-4 h-4" />,
              label: 'Pressure',
              value: `${currentConditions.atmosphericPressure} hPa`,
              sub: (
                <span className="flex items-center gap-1">
                  {pressureTrendIcon[currentConditions.pressureTrend]}
                  {currentConditions.pressureTrend.charAt(0).toUpperCase() + currentConditions.pressureTrend.slice(1)}
                </span>
              ),
              good: currentConditions.pressureTrend === 'rising',
            },
            {
              icon: <Cloud className="w-4 h-4" />,
              label: 'Cloud Cover',
              value: `${currentConditions.cloudCover}%`,
              sub: currentConditions.cloudType.split('—')[0].trim(),
              good: currentConditions.cloudCover < 70,
            },
            {
              icon: <Eye className="w-4 h-4" />,
              label: 'Visibility',
              value: `${currentConditions.visibility} km`,
              sub: currentConditions.visibility >= 10 ? 'Good — mist in gullies only' : 'Reduced visibility',
              good: currentConditions.visibility >= 10,
            },
            {
              icon: <Sun className="w-4 h-4" />,
              label: 'UV Index',
              value: `${currentConditions.uvIndex}`,
              sub: currentConditions.uvIndex <= 3 ? 'Low — moderate sun protection' : 'Moderate — use sun protection',
              good: true,
            },
          ].map((metric) => (
            <div key={metric.label} className="bg-stone-50 rounded-xl p-3">
              <div
                className={`flex items-center gap-1.5 text-xs mb-1.5 ${
                  metric.good ? 'text-emerald-600' : 'text-amber-600'
                }`}
              >
                {metric.icon}
                <span className="font-medium">{metric.label}</span>
              </div>
              <div className="text-xl font-bold text-stone-800">{metric.value}</div>
              <div className="text-xs text-stone-400 mt-0.5">
                {typeof metric.sub === 'string' ? metric.sub : metric.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Sunrise/Sunset */}
        <div className="mt-4 flex items-center gap-6 bg-stone-50 rounded-xl p-3">
          <div className="flex items-center gap-2">
            <Sunrise className="w-4 h-4 text-amber-500" />
            <div>
              <div className="text-xs text-stone-500">Sunrise</div>
              <div className="text-sm font-bold text-stone-800">{currentConditions.sunrise}</div>
            </div>
          </div>
          <div className="w-px h-8 bg-stone-200" />
          <div className="flex items-center gap-2">
            <Sunrise className="w-4 h-4 text-orange-500 rotate-180" />
            <div>
              <div className="text-xs text-stone-500">Sunset</div>
              <div className="text-sm font-bold text-stone-800">{currentConditions.sunset}</div>
            </div>
          </div>
          <div className="w-px h-8 bg-stone-200" />
          <div>
            <div className="text-xs text-stone-500">Daylight</div>
            <div className="text-sm font-bold text-stone-800">
              {(() => {
                const [rh, rm] = currentConditions.sunrise.split(':').map(Number);
                const [sh, sm] = currentConditions.sunset.split(':').map(Number);
                const mins = (sh * 60 + sm) - (rh * 60 + rm);
                return `${Math.floor(mins / 60)}h ${mins % 60}m`;
              })()}
            </div>
          </div>
        </div>
      </div>

      {/* Microclimate zones */}
      <div>
        <h3 className="text-sm font-bold text-stone-700 mb-3">Microclimate Analysis by Elevation</h3>
        <p className="text-xs text-stone-500 mb-4">
          The Adelaide Hills spans 300–720m elevation. Temperature, humidity, and soil conditions vary significantly
          across this range, creating distinct foraging zones.
        </p>
        <div className="space-y-3">
          {microclimateZones.map((zone) => {
            const rating = ratingConfig[zone.foragingRating];
            return (
              <div
                key={zone.name}
                className={`rounded-xl border p-4 ${rating.bg} ${rating.border}`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h4 className="text-sm font-bold text-stone-800">{zone.name}</h4>
                    <p className="text-xs text-stone-500">{zone.elevationRange}</p>
                  </div>
                  <span
                    className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${rating.text} bg-white/60`}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${rating.dot}`} />
                    {rating.label}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-2">
                  <div>
                    <div className="text-xs text-stone-500">Air Temp</div>
                    <div className="text-sm font-bold text-stone-800">{zone.currentTemp}°C</div>
                  </div>
                  <div>
                    <div className="text-xs text-stone-500">Soil Temp</div>
                    <div className="text-sm font-bold text-stone-800">{zone.soilTemp}</div>
                  </div>
                  <div>
                    <div className="text-xs text-stone-500">Humidity</div>
                    <div className="text-sm font-bold text-stone-800">{zone.humidity}%</div>
                  </div>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">{zone.conditions}</p>
                <p className="text-xs text-stone-500 leading-relaxed mt-1 italic">{zone.notes}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hourly forecast */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
        <h3 className="text-sm font-bold text-stone-700 mb-4">Today's Hourly Forecast</h3>
        <div className="overflow-x-auto -mx-5 px-5">
          <div className="flex gap-0 min-w-[600px]">
            {hourlyForecast.map((hour) => {
              const quality = qualityConfig[hour.foragingQuality];
              return (
                <div key={hour.time} className="flex-1 flex flex-col items-center gap-1.5 py-2">
                  <span className="text-[10px] font-mono text-stone-400">{hour.time}</span>
                  <div className={`w-3 h-3 rounded-full ${quality.bg}`} title={quality.label} />
                  <span className="text-xs font-bold text-stone-700">{hour.temp}°</span>
                  <span className="text-[10px] text-blue-500">{hour.humidity}%</span>
                  <span className="text-[10px] text-stone-400">{hour.windSpeed}</span>
                  <span className={`text-[9px] font-semibold ${quality.text}`}>{quality.label}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-stone-100 text-[10px] text-stone-400">
          <span>Temp (°C)</span>
          <span className="text-blue-500">Humidity (%)</span>
          <span>Wind (km/h)</span>
        </div>
        <p className="text-xs text-stone-500 mt-2">
          The optimal foraging window today is <strong>6:00–10:00am</strong>. Morning mist and cool temperatures
          provide the best conditions. Afternoon warming and increasing wind reduce foraging quality.
        </p>
      </div>

      {/* Rainfall history */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
        <h3 className="text-sm font-bold text-stone-700 mb-3">14-Day Rainfall History</h3>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center bg-blue-50 rounded-xl p-3">
            <div className="text-2xl font-bold text-blue-600">{recentRainfall.total7day}mm</div>
            <div className="text-xs text-stone-500">Last 7 days</div>
          </div>
          <div className="text-center bg-blue-50 rounded-xl p-3">
            <div className="text-2xl font-bold text-blue-700">{recentRainfall.total14day}mm</div>
            <div className="text-xs text-stone-500">Last 14 days</div>
          </div>
          <div className="text-center bg-stone-50 rounded-xl p-3">
            <div className="text-2xl font-bold text-stone-700">{recentRainfall.daysSinceRain}</div>
            <div className="text-xs text-stone-500">Days since rain</div>
          </div>
        </div>
        <div className="flex items-end gap-1 h-20">
          {rainfallHistory.map((day) => (
            <div key={day.date} className="flex-1 flex flex-col items-center gap-0.5">
              <div className="text-[9px] text-stone-400">{day.rainfall > 0 ? `${day.rainfall}` : ''}</div>
              <div
                className="w-full rounded-t bg-blue-400 transition-all duration-500 min-h-[2px]"
                style={{ height: `${(day.rainfall / maxRainfall) * 56}px` }}
              />
              <span className="text-[9px] text-stone-400 leading-none">
                {day.date.split(' ')[0]}
              </span>
            </div>
          ))}
        </div>
        <p className="text-xs text-stone-500 mt-3">
          {recentRainfall.daysSinceRain <= 5 && recentRainfall.total7day >= 15
            ? `The ${recentRainfall.lastRainAmount}mm event on ${recentRainfall.lastRainDate} was the key trigger for current fruiting. The ${recentRainfall.daysSinceRain}-day drying period has brought substrate moisture to optimal levels.`
            : recentRainfall.daysSinceRain > 7
              ? 'No significant rainfall in the past week. Soil moisture is declining. Rain is needed to trigger new fruiting.'
              : 'Recent rainfall has maintained soil moisture. Monitor conditions for the next fruiting window.'}
        </p>
      </div>

      {/* 7-day forecast */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
        <h3 className="text-sm font-bold text-stone-700 mb-4">7-Day Forecast & Foraging Outlook</h3>
        <div className="space-y-2">
          {forecast.map((day) => {
            const outlook = ratingConfig[day.foragingOutlook];
            return (
              <div
                key={day.date}
                className={`flex items-center gap-3 p-3 rounded-xl border ${outlook.bg} ${outlook.border}`}
              >
                <div className="w-16 shrink-0">
                  <div className="text-sm font-bold text-stone-800">{day.label}</div>
                  <div className="text-[10px] text-stone-400">{day.date}</div>
                </div>
                <div className="flex-1 grid grid-cols-4 gap-2 text-xs">
                  <div>
                    <div className="text-stone-400">Temp</div>
                    <div className="font-semibold text-stone-700">{day.minTemp}–{day.maxTemp}°C</div>
                  </div>
                  <div>
                    <div className="text-stone-400">Rain</div>
                    <div className="font-semibold text-stone-700">{day.rainfall > 0 ? `${day.rainfall}mm` : '—'}</div>
                  </div>
                  <div>
                    <div className="text-stone-400">Humidity</div>
                    <div className="font-semibold text-stone-700">{day.humidity}%</div>
                  </div>
                  <div>
                    <div className="text-stone-400">Wind</div>
                    <div className="font-semibold text-stone-700">{day.windSpeed} km/h</div>
                  </div>
                </div>
                <span
                  className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${outlook.text} bg-white/60`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${outlook.dot}`} />
                  {outlook.label}
                </span>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-stone-500 mt-3 pt-3 border-t border-stone-100">
          {forecast.some((d) => d.rainfall > 5)
            ? 'Upcoming rain events will recharge soil moisture. The post-rain window 3–5 days after the next significant rainfall looks promising for foraging.'
            : 'No significant rain in the 7-day forecast. Current soil moisture will gradually decline. Monitor for weather pattern changes.'}
        </p>
      </div>

      {/* Weather summary for foraging */}
      <div className="bg-stone-900 rounded-2xl p-5 text-white">
        <h3 className="text-sm font-bold mb-3">Foraging Weather Summary</h3>
        <div className="space-y-2 text-sm text-stone-300 leading-relaxed">
          <p>
            Today presents <strong className={currentConditions.overallRating === 'excellent' ? 'text-emerald-400' : currentConditions.overallRating === 'good' ? 'text-lime-400' : 'text-amber-400'}>{currentConditions.overallRating}</strong> foraging conditions across the
            upper Adelaide Hills (400–520m elevation). The combination of recent rainfall ({recentRainfall.total7day}mm/7 days), soil
            temperatures ({currentConditions.soilTempLow}–{currentConditions.soilTempHigh}°C), and ambient humidity ({currentConditions.humidity}%) {currentConditions.overallRatingScore >= 65 ? 'creates a productive fruiting window.' : 'suggests challenging conditions — focus on the best micro-sites.'}
          </p>
          {recentRainfall.daysSinceRain <= 5 && recentRainfall.total7day >= 15 && (
            <p>
              The {recentRainfall.daysSinceRain}-day drying period since the last significant rainfall on {recentRainfall.lastRainDate} has
              brought substrate moisture to {currentConditions.soilMoisture === 'optimal' ? 'the ideal level' : currentConditions.soilMoisture === 'saturated' ? 'above optimal — allow more drying time' : 'below optimal — rain is needed'}.
              {currentConditions.pressureTrend === 'rising' && ' Rising atmospheric pressure indicates stable conditions with no immediate rain threat.'}
            </p>
          )}
          {currentConditions.soilTempHigh > 15 && (
            <p>
              Lower elevation sites (300–380m) are marginal today due to warmer soil temperatures, which
              are above the ideal fruiting range. Focus your efforts on the upper slopes and ridge crests.
            </p>
          )}
          {forecast.some((d) => d.rainfall > 5) && (
            <p className="text-amber-400 font-medium">
              Looking ahead: upcoming rain will reset the moisture cycle. The post-rain window 3–5 days after
              the next significant rainfall is projected to be the next excellent foraging period.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
