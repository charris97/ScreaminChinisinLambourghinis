import { Droplets, Thermometer, Wind, Cloud, CloudRain } from 'lucide-react';
import { useWeather } from '../hooks/WeatherContext';

const soilMoistureConfig = {
  dry: { label: 'Dry', color: 'text-red-500', bg: 'bg-red-50', bar: 'bg-red-400', width: '15%' },
  low: { label: 'Low', color: 'text-amber-500', bg: 'bg-amber-50', bar: 'bg-amber-400', width: '35%' },
  optimal: { label: 'Optimal', color: 'text-emerald-600', bg: 'bg-emerald-50', bar: 'bg-emerald-500', width: '70%' },
  saturated: { label: 'Saturated', color: 'text-blue-600', bg: 'bg-blue-50', bar: 'bg-blue-500', width: '95%' },
};

const outlookColors = {
  poor: 'bg-red-400',
  fair: 'bg-amber-400',
  good: 'bg-lime-500',
  excellent: 'bg-emerald-500',
};

const outlookTextColors = {
  poor: 'text-red-700',
  fair: 'text-amber-700',
  good: 'text-lime-700',
  excellent: 'text-emerald-700',
};

export default function ConditionsPanel() {
  const { data, loading } = useWeather();

  if (loading && !data) {
    return (
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-stone-800 tracking-tight">Current Conditions</h2>
        <div className="bg-white rounded-xl border border-stone-100 p-8 text-center">
          <div className="animate-pulse text-stone-400 text-sm">Loading conditions...</div>
        </div>
      </section>
    );
  }

  if (!data) {
    return (
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-stone-800 tracking-tight">Current Conditions</h2>
        <div className="bg-white rounded-xl border border-stone-100 p-8 text-center text-red-500 text-sm">
          Unable to load conditions. Please try refreshing.
        </div>
      </section>
    );
  }

  const { currentConditions, recentRainfall, rainfallHistory, forecast } = data;
  const moisture = soilMoistureConfig[currentConditions.soilMoisture];
  const maxRainfall = Math.max(...rainfallHistory.map((d) => d.rainfall), 1);

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold text-stone-800 tracking-tight">Current Conditions</h2>

      {/* Key metrics grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {
            icon: <Thermometer className="w-4 h-4" />,
            label: 'Air Temp',
            value: `${currentConditions.airTemp}°C`,
            sub: 'Ideal range: 8–18°C',
            good: currentConditions.airTemp >= 8 && currentConditions.airTemp <= 18,
          },
          {
            icon: <Droplets className="w-4 h-4" />,
            label: 'Humidity',
            value: `${currentConditions.humidity}%`,
            sub: 'Ideal: >65%',
            good: currentConditions.humidity >= 65,
          },
          {
            icon: <Thermometer className="w-4 h-4" />,
            label: 'Soil Temp',
            value: `${currentConditions.soilTempLow}–${currentConditions.soilTempHigh}°C`,
            sub: 'Ideal: 10–15°C',
            good: currentConditions.soilTempHigh <= 15,
          },
          {
            icon: <Wind className="w-4 h-4" />,
            label: 'Wind',
            value: `${currentConditions.windSpeed} km/h`,
            sub: `${currentConditions.windDirection} — ${currentConditions.windSpeed < 15 ? 'Calm' : 'Moderate'}`,
            good: currentConditions.windSpeed < 20,
          },
        ].map((metric) => (
          <div
            key={metric.label}
            className="bg-white rounded-xl border border-stone-100 p-4 shadow-sm"
          >
            <div className={`flex items-center gap-1.5 text-xs mb-2 ${metric.good ? 'text-emerald-600' : 'text-amber-600'}`}>
              {metric.icon}
              <span className="font-medium">{metric.label}</span>
            </div>
            <div className="text-2xl font-bold text-stone-800">{metric.value}</div>
            <div className="text-xs text-stone-400 mt-1">{metric.sub}</div>
          </div>
        ))}
      </div>

      {/* Soil moisture */}
      <div className={`rounded-xl border p-4 ${moisture.bg} border-stone-100`}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-stone-700">Soil Moisture Status</span>
          <span className={`text-sm font-bold ${moisture.color}`}>{moisture.label}</span>
        </div>
        <div className="w-full bg-stone-200 rounded-full h-2.5">
          <div
            className={`${moisture.bar} h-2.5 rounded-full transition-all duration-700`}
            style={{ width: moisture.width }}
          />
        </div>
        <div className="flex justify-between text-xs text-stone-400 mt-1.5">
          <span>Dry</span>
          <span>Low</span>
          <span>Optimal</span>
          <span>Saturated</span>
        </div>
      </div>

      {/* Rainfall summary */}
      <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-4">
        <h3 className="text-sm font-bold text-stone-700 mb-3">14-Day Rainfall Summary</h3>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{recentRainfall.total7day}mm</div>
            <div className="text-xs text-stone-400">Last 7 days</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-700">{recentRainfall.total14day}mm</div>
            <div className="text-xs text-stone-400">Last 14 days</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-stone-700">{recentRainfall.daysSinceRain}</div>
            <div className="text-xs text-stone-400">Days since rain</div>
          </div>
        </div>

        {/* Rainfall bar chart */}
        <div className="flex items-end gap-1 h-16">
          {rainfallHistory.map((day, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
              <div
                className="w-full rounded-t bg-blue-400 transition-all duration-500 min-h-[2px]"
                style={{ height: `${(day.rainfall / maxRainfall) * 52}px` }}
                title={`${day.date}: ${day.rainfall}mm`}
              />
              {i === 0 || i === rainfallHistory.length - 1 || day.rainfall >= 10 ? (
                <span className="text-[9px] text-stone-400 leading-none">{day.date.split(' ')[0]}</span>
              ) : (
                <span className="text-[9px] text-transparent">·</span>
              )}
            </div>
          ))}
        </div>
        <p className="text-xs text-stone-500 mt-2">
          {recentRainfall.daysSinceRain <= 5 && recentRainfall.total7day >= 15
            ? `Key event: ${recentRainfall.lastRainAmount}mm on ${recentRainfall.lastRainDate} — soil is well-charged. ${recentRainfall.daysSinceRain}-day drying period achieved.`
            : recentRainfall.daysSinceRain > 7
              ? 'No significant rainfall recently. Soil moisture is declining. Rain is needed to trigger new fruiting.'
              : 'Recent rainfall has maintained soil moisture levels. Monitor for the next fruiting window.'}
        </p>
      </div>

      {/* 7-day forecast */}
      <div className="bg-white rounded-xl border border-stone-100 shadow-sm p-4">
        <h3 className="text-sm font-bold text-stone-700 mb-3 flex items-center gap-2">
          <Cloud className="w-4 h-4 text-stone-400" />
          7-Day Outlook
        </h3>
        <div className="grid grid-cols-7 gap-1">
          {forecast.map((day) => (
            <div key={day.date} className="flex flex-col items-center gap-1">
              <span className="text-xs font-semibold text-stone-500">{day.label}</span>
              <div className={`w-2 h-2 rounded-full ${outlookColors[day.foragingOutlook]}`} />
              {day.rainfall > 0 ? (
                <CloudRain className="w-4 h-4 text-blue-400" />
              ) : (
                <div className="w-4 h-4 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full border-2 border-amber-300 bg-amber-100" />
                </div>
              )}
              <span className="text-xs text-stone-600 font-medium">{day.maxTemp}°</span>
              {day.rainfall > 0 && (
                <span className="text-[10px] text-blue-500">{day.rainfall}mm</span>
              )}
              <span className={`text-[10px] font-semibold capitalize ${outlookTextColors[day.foragingOutlook]}`}>
                {day.foragingOutlook}
              </span>
            </div>
          ))}
        </div>
        <p className="text-xs text-stone-500 mt-3 pt-3 border-t border-stone-100">
          {forecast.some((d) => d.rainfall > 5)
            ? 'Upcoming rain will recharge soil moisture. The post-rain window 3–5 days after the next significant rainfall looks promising.'
            : 'No significant rain in the 7-day forecast. Current soil moisture will gradually decline.'}
        </p>
      </div>
    </section>
  );
}
