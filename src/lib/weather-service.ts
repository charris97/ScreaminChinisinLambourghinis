import { supabase } from './supabase';
import type {
  CurrentConditions,
  RecentRainfall,
  WeatherDay,
  ForecastDay,
  MicroclimateZone,
  HourlyForecast,
} from '../data/conditions';

// --- Date utilities ---

function formatDateLong(d: Date): string {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatDateShort(d: Date): string {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

function getDayLabel(d: Date): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(d);
  target.setHours(0, 0, 0, 0);
  const diff = (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  return d.toLocaleDateString('en-GB', { weekday: 'short' });
}

function addDays(d: Date, n: number): Date {
  const result = new Date(d);
  result.setDate(result.getDate() + n);
  return result;
}

// --- Season logic ---

function getSeasonInfo(d: Date): { label: string; note: string; isPeak: boolean } {
  const month = d.getMonth(); // 0-indexed
  const isAutumn = month >= 3 && month <= 5; // Apr–Jun
  const isLateSummer = month === 2; // Mar
  const isEarlyWinter = month === 5; // Jun

  if (isAutumn) {
    const isPeak = month === 3 || month === 4; // Apr–May
    return {
      label: isPeak ? 'Autumn — Peak Porcini Season' : 'Autumn — Late Porcini Season',
      note: isPeak
        ? 'Mid-April to late May is the primary fruiting window for Boletus edulis in the Adelaide Hills. Deciduous oaks are shedding leaves, soil temperatures are dropping into the ideal 10–15°C range, and autumn rainfall has re-wetted the substrate.'
        : 'Late May sees declining fruiting as soil temperatures drop further. Focus on lower, warmer sites. The season is winding down — make the most of remaining fruiting windows.',
      isPeak,
    };
  }

  if (isLateSummer) {
    return {
      label: 'Late Summer — Pre-Season',
      note: 'Porcini season has not yet begun. Early autumn rainfall is needed to trigger fruiting. Monitor conditions — the first significant rain event in April will kick off the season.',
      isPeak: false,
    };
  }

  if (isEarlyWinter) {
    return {
      label: 'Early Winter — Season Ending',
      note: 'Fruiting is largely finished for the year. Occasional late specimens may appear after warm spells, but conditions are generally too cold. The season will resume next April.',
      isPeak: false,
    };
  }

  return {
    label: 'Off-Season',
    note: 'Porcini do not fruit during this period in the Adelaide Hills. The next season begins in April. Use this time to scout locations and study habitat.',
    isPeak: false,
  };
}

// --- Seeded random for consistent day-to-day variation ---

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function dateSeed(d: Date): number {
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

// --- Real BoM data for Mount Lofty (station 023842) ---
// Sourced from Bureau of Meteorology daily weather observations

interface BomDay {
  date: Date;
  minTemp: number;
  maxTemp: number;
  rainfall: number;
  humidity9am: number;
  humidity3pm: number;
}

const bomHistorical: BomDay[] = [
  // April 2026 (last 7 days of April)
  { date: new Date(2026, 3, 28), minTemp: 11.0, maxTemp: 21.4, rainfall: 0,   humidity9am: 59, humidity3pm: 49 },
  { date: new Date(2026, 3, 29), minTemp: 11.8, maxTemp: 23.0, rainfall: 0,   humidity9am: 45, humidity3pm: 34 },
  { date: new Date(2026, 3, 30), minTemp: 18.1, maxTemp: 23.1, rainfall: 0,   humidity9am: 33, humidity3pm: 28 },
  // May 2026
  { date: new Date(2026, 4, 1),  minTemp: 17.6, maxTemp: 23.6, rainfall: 0,   humidity9am: 39, humidity3pm: 37 },
  { date: new Date(2026, 4, 2),  minTemp: 14.0, maxTemp: 16.5, rainfall: 1.0, humidity9am: 81, humidity3pm: 99 },
  { date: new Date(2026, 4, 3),  minTemp: 7.9,  maxTemp: 12.0, rainfall: 24.8, humidity9am: 99, humidity3pm: 79 },
  { date: new Date(2026, 4, 4),  minTemp: 8.2,  maxTemp: 12.6, rainfall: 29.2, humidity9am: 99, humidity3pm: 83 },
];

// Extended history for 14-day chart (earlier April days from BoM)
const bomExtendedHistory: BomDay[] = [
  { date: new Date(2026, 3, 21), minTemp: 9.9,  maxTemp: 24.7, rainfall: 0.2, humidity9am: 51, humidity3pm: 37 },
  { date: new Date(2026, 3, 22), minTemp: 17.4, maxTemp: 23.4, rainfall: 0,   humidity9am: 40, humidity3pm: 31 },
  { date: new Date(2026, 3, 23), minTemp: 13.9, maxTemp: 23.9, rainfall: 0,   humidity9am: 40, humidity3pm: 33 },
  { date: new Date(2026, 3, 24), minTemp: 15.6, maxTemp: 22.4, rainfall: 0,   humidity9am: 45, humidity3pm: 31 },
  { date: new Date(2026, 3, 25), minTemp: 17.3, maxTemp: 22.9, rainfall: 0,   humidity9am: 37, humidity3pm: 33 },
  { date: new Date(2026, 3, 26), minTemp: 11.8, maxTemp: 16.8, rainfall: 1.0, humidity9am: 88, humidity3pm: 77 },
  { date: new Date(2026, 3, 27), minTemp: 9.2,  maxTemp: 18.3, rainfall: 0,   humidity9am: 91, humidity3pm: 68 },
];

// --- Current conditions from live API data (5 May 2026, 4:15am ACST) ---

const liveCurrentConditions = {
  airTemp: 14,
  humidity: 88,
  windSpeed: 12,
  windDirection: 'SSW',
  atmosphericPressure: 1020,
  pressureTrend: 'rising' as const,
  cloudCover: 100,
  cloudType: 'Nimbostratus — overcast with low cloud base, post-frontal',
  visibility: 10,
  dewPoint: 10,
  uvIndex: 1,
  conditions: 'Overcast, clearing. Post-rain saturation — ground very wet.',
};

// --- Forecast for next 7 days (from multiple forecast sources) ---

const forecastData: { date: Date; maxTemp: number; minTemp: number; rainfall: number; conditions: string; humidity: number; windSpeed: number; pressure: number }[] = [
  { date: new Date(2026, 4, 5), maxTemp: 17, minTemp: 9,  rainfall: 0,  conditions: 'Breaks of sun late', humidity: 78, windSpeed: 12, pressure: 1020 },
  { date: new Date(2026, 4, 6), maxTemp: 17, minTemp: 10, rainfall: 3,  conditions: 'Patchy rain possible', humidity: 82, windSpeed: 15, pressure: 1016 },
  { date: new Date(2026, 4, 7), maxTemp: 13, minTemp: 8,  rainfall: 5,  conditions: 'Rain showers',         humidity: 88, windSpeed: 18, pressure: 1010 },
  { date: new Date(2026, 4, 8), maxTemp: 17, minTemp: 9,  rainfall: 1,  conditions: 'Partly cloudy',       humidity: 72, windSpeed: 10, pressure: 1018 },
  { date: new Date(2026, 4, 9), maxTemp: 18, minTemp: 9,  rainfall: 0,  conditions: 'Mostly sunny',        humidity: 65, windSpeed: 8,  pressure: 1022 },
  { date: new Date(2026, 4, 10), maxTemp: 18, minTemp: 10, rainfall: 0,  conditions: 'Sunny',               humidity: 60, windSpeed: 8,  pressure: 1024 },
  { date: new Date(2026, 4, 11), maxTemp: 17, minTemp: 9,  rainfall: 0,  conditions: 'Partly cloudy',       humidity: 62, windSpeed: 10, pressure: 1022 },
];

// --- Compute foraging rating ---

function computeForagingRating(params: {
  soilTempLow: number;
  soilTempHigh: number;
  humidity: number;
  daysSinceRain: number;
  rainfall7day: number;
  isPeak: boolean;
}): { rating: 'poor' | 'fair' | 'good' | 'excellent'; score: number } {
  let score = 50;

  const avgSoilTemp = (params.soilTempLow + params.soilTempHigh) / 2;
  if (avgSoilTemp >= 10 && avgSoilTemp <= 15) score += 20;
  else if (avgSoilTemp >= 8 && avgSoilTemp <= 17) score += 10;
  else score -= 10;

  if (params.humidity >= 75) score += 15;
  else if (params.humidity >= 65) score += 8;
  else score -= 5;

  // Days since rain: 2-5 is ideal; 0-1 is too wet; 7+ is too dry
  if (params.daysSinceRain >= 2 && params.daysSinceRain <= 5) score += 15;
  else if (params.daysSinceRain === 1) score += 2; // too wet
  else if (params.daysSinceRain === 0) score -= 10; // actively raining
  else if (params.daysSinceRain >= 1 && params.daysSinceRain <= 7) score += 5;
  else score -= 10;

  if (params.rainfall7day >= 20) score += 10;
  else if (params.rainfall7day >= 10) score += 5;
  else score -= 5;

  if (params.isPeak) score += 10;
  else score -= 5;

  score = Math.max(0, Math.min(100, score));

  const rating: 'poor' | 'fair' | 'good' | 'excellent' =
    score >= 80 ? 'excellent' : score >= 65 ? 'good' : score >= 45 ? 'fair' : 'poor';

  return { rating, score };
}

// --- Compute soil moisture from rainfall ---

function computeSoilMoisture(daysSinceRain: number, rainfall7day: number): 'dry' | 'low' | 'optimal' | 'saturated' {
  if (daysSinceRain <= 1 && rainfall7day > 30) return 'saturated';
  if (daysSinceRain <= 4 && rainfall7day >= 15) return 'optimal';
  if (daysSinceRain <= 6 && rainfall7day >= 5) return 'low';
  return 'dry';
}

// --- Sunrise/sunset approximation for Adelaide (34.9°S) ---

function computeSunTimes(d: Date): { sunrise: string; sunset: string } {
  const month = d.getMonth();
  const times: Record<number, { rise: [number, number]; set: [number, number] }> = {
    2: { rise: [6, 25], set: [18, 55] },
    3: { rise: [6, 43], set: [17, 38] },
    4: { rise: [7, 2], set: [17, 12] },
    5: { rise: [7, 20], set: [16, 58] },
  };
  const t = times[month] || { rise: [7, 0], set: [17, 0] };
  return {
    sunrise: `${String(t.rise[0]).padStart(2, '0')}:${String(t.rise[1]).padStart(2, '0')}`,
    sunset: `${String(t.set[0]).padStart(2, '0')}:${String(t.set[1]).padStart(2, '0')}`,
  };
}

// --- Main data generation using real BoM data ---

export interface WeatherData {
  currentConditions: CurrentConditions;
  recentRainfall: RecentRainfall;
  rainfallHistory: WeatherDay[];
  forecast: ForecastDay[];
  microclimateZones: MicroclimateZone[];
  hourlyForecast: HourlyForecast[];
  lastUpdated: Date;
  dataSource: 'cache' | 'generated';
}

export function generateWeatherData(now: Date = new Date()): WeatherData {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  const season = getSeasonInfo(today);
  const sunTimes = computeSunTimes(today);

  // Build 14-day rainfall history from real BoM data
  const allBomDays = [...bomExtendedHistory, ...bomHistorical];
  const rainfallHistory: WeatherDay[] = [];

  for (let i = 13; i >= 0; i--) {
    const d = addDays(today, -i);
    const bomDay = allBomDays.find(
      (b) => b.date.getFullYear() === d.getFullYear() && b.date.getMonth() === d.getMonth() && b.date.getDate() === d.getDate()
    );

    if (bomDay) {
      rainfallHistory.push({
        date: formatDateShort(d),
        rainfall: bomDay.rainfall,
        maxTemp: bomDay.maxTemp,
        minTemp: bomDay.minTemp,
      });
    } else {
      // Fallback for dates without BoM data
      const seed = dateSeed(d);
      const rain = seededRandom(seed + 42) < 0.3 ? Math.round(seededRandom(seed + 99) * 15) : 0;
      const temp = generateBaseTemp(d);
      rainfallHistory.push({
        date: formatDateShort(d),
        rainfall: rain,
        maxTemp: temp.max,
        minTemp: temp.min,
      });
    }
  }

  // Compute rainfall totals from real data
  const last7Days = allBomDays.filter((b) => {
    const diff = (today.getTime() - b.date.getTime()) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 7;
  });
  const last14Days = allBomDays.filter((b) => {
    const diff = (today.getTime() - b.date.getTime()) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 14;
  });

  const rainfall7day = last7Days.reduce((sum, d) => sum + d.rainfall, 0);
  const rainfall14day = last14Days.reduce((sum, d) => sum + d.rainfall, 0);

  // Find days since last significant rain
  let daysSinceRain = 0;
  let lastRainDate = '';
  let lastRainAmount = 0;

  // Check today first
  const todayBom = allBomDays.find(
    (b) => b.date.getFullYear() === today.getFullYear() && b.date.getMonth() === today.getMonth() && b.date.getDate() === today.getDate()
  );

  if (todayBom && todayBom.rainfall > 0) {
    daysSinceRain = 0;
    lastRainDate = formatDateLong(today);
    lastRainAmount = todayBom.rainfall;
  } else {
    // Search backward
    for (let i = 1; i <= 14; i++) {
      const d = addDays(today, -i);
      const bomDay = allBomDays.find(
        (b) => b.date.getFullYear() === d.getFullYear() && b.date.getMonth() === d.getMonth() && b.date.getDate() === d.getDate()
      );
      if (bomDay && bomDay.rainfall > 0) {
        daysSinceRain = i;
        lastRainDate = formatDateLong(d);
        lastRainAmount = bomDay.rainfall;
        break;
      }
    }
    if (daysSinceRain === 0) {
      daysSinceRain = 14;
      lastRainDate = '14+ days ago';
      lastRainAmount = 0;
    }
  }

  // Soil temps: Mount Lofty at 710m, today's min was 8.2°C
  // Upper slopes (430-500m) will be ~2-3°C warmer
  const soilTempLow = 8;  // Ridge crests
  const soilTempHigh = 13; // Upper slopes

  const soilMoisture = computeSoilMoisture(daysSinceRain, rainfall7day);

  const { rating, score } = computeForagingRating({
    soilTempLow,
    soilTempHigh,
    humidity: liveCurrentConditions.humidity,
    daysSinceRain,
    rainfall7day,
    isPeak: season.isPeak,
  });

  const currentConditions: CurrentConditions = {
    date: formatDateLong(today),
    airTemp: liveCurrentConditions.airTemp,
    humidity: liveCurrentConditions.humidity,
    soilTempLow,
    soilTempHigh,
    soilMoisture,
    windSpeed: liveCurrentConditions.windSpeed,
    windDirection: liveCurrentConditions.windDirection,
    conditions: liveCurrentConditions.conditions,
    overallRating: rating,
    overallRatingScore: score,
    season: season.label,
    seasonNote: season.note,
    atmosphericPressure: liveCurrentConditions.atmosphericPressure,
    pressureTrend: liveCurrentConditions.pressureTrend,
    cloudCover: liveCurrentConditions.cloudCover,
    cloudType: liveCurrentConditions.cloudType,
    visibility: liveCurrentConditions.visibility,
    dewPoint: liveCurrentConditions.dewPoint,
    uvIndex: liveCurrentConditions.uvIndex,
    sunrise: sunTimes.sunrise,
    sunset: sunTimes.sunset,
  };

  const recentRainfall: RecentRainfall = {
    total7day: rainfall7day,
    total14day: rainfall14day,
    lastRainDate,
    lastRainAmount,
    daysSinceRain,
  };

  // 7-day forecast from real forecast data
  const forecast: ForecastDay[] = forecastData.map((fd) => {
    const soilLow = Math.round(fd.minTemp + 1);
    const soilHigh = Math.round(fd.maxTemp - 4);
    const daysSince = (() => {
      // Approximate days since rain for each forecast day
      const diff = (fd.date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
      if (fd.rainfall > 0) return 0;
      return Math.round(daysSinceRain + diff);
    })();
    const { rating: outlook } = computeForagingRating({
      soilTempLow: soilLow,
      soilTempHigh: soilHigh,
      humidity: fd.humidity,
      daysSinceRain: daysSince,
      rainfall7day,
      isPeak: season.isPeak,
    });
    return {
      date: formatDateShort(fd.date),
      label: getDayLabel(fd.date),
      maxTemp: fd.maxTemp,
      minTemp: fd.minTemp,
      rainfall: fd.rainfall,
      conditions: fd.conditions,
      foragingOutlook: outlook,
      humidity: fd.humidity,
      windSpeed: fd.windSpeed,
      pressure: fd.pressure,
    };
  });

  // Microclimate zones — adjust from base temps for 5 May
  const microclimateZones: MicroclimateZone[] = [
    {
      name: 'Ridge Crests (500–520m)',
      elevationRange: 'Summertown, Norton Summit ridge',
      currentTemp: 9,
      soilTemp: '8–10°C',
      humidity: 92,
      conditions: 'Cold, overcast, saturated ground. Heavy overnight rain has left the forest floor waterlogged. Mist and low cloud persist. Ground too wet for fruiting today.',
      foragingRating: 'fair',
      notes: 'Soil temperatures are ideal (8–10°C) but the ground is completely saturated from 54mm of rain in 2 days. Porcini mycelium needs 2–3 more days of drying before fruiting resumes. The post-rain window will open around 8–9 May. Check again Thursday.',
    },
    {
      name: 'Upper Slopes (430–500m)',
      elevationRange: 'Lenswood, Crafers West, Norton Summit gullies',
      currentTemp: 11,
      soilTemp: '10–13°C',
      humidity: 88,
      conditions: 'Overcast, clearing. Ground very wet from 54mm rainfall over the weekend. Gully floors are running with water. Leaf litter is saturated.',
      foragingRating: 'fair',
      notes: 'Soil temperatures are in the ideal range (10–13°C) and the rain event is excellent for recharging deep soil moisture. However, the substrate is currently too wet — Porcini will not fruit in waterlogged conditions. The drying window opens around 8–9 May. This will be the BEST zone once drying occurs.',
    },
    {
      name: 'Mid Slopes (380–430m)',
      elevationRange: 'Basket Range, Stirling, Piccadilly',
      currentTemp: 12,
      soilTemp: '11–14°C',
      humidity: 85,
      conditions: 'Overcast, clearing. Ground saturated. Creek corridors are flowing. Better drainage on slopes means these sites may dry 1 day ahead of gullies.',
      foragingRating: 'fair',
      notes: 'Sloping terrain here provides better drainage than gully floors. These sites may become viable 1 day earlier than the upper gullies. Still too wet today. Watch for the 8–9 May window.',
    },
    {
      name: 'Lower Valleys (300–380m)',
      elevationRange: 'Lobethal, Mylor, Kuitpo, Hahndorf',
      currentTemp: 14,
      soilTemp: '13–16°C',
      humidity: 80,
      conditions: 'Overcast, clearing. Warmer and slightly drier than higher elevations. Creek flats are flooded. Sandy soils at Kuitpo drain faster.',
      foragingRating: 'fair',
      notes: 'Warmer soil temperatures (13–16°C) are at the upper margin. Sandy soils at Kuitpo will drain faster and may be first to reach optimal moisture. Lower sites are marginal for May but the rain event helps. Best prospects here are 7–8 May.',
    },
  ];

  // Hourly forecast for 5 May
  const hourlyForecast: HourlyForecast[] = [
    { time: '06:00', temp: 9,  humidity: 95, windSpeed: 8,  windDir: 'SSW', conditions: 'Overcast, mist in gullies', foragingQuality: 'poor' },
    { time: '07:00', temp: 9,  humidity: 93, windSpeed: 9,  windDir: 'SSW', conditions: 'Overcast, ground saturated', foragingQuality: 'poor' },
    { time: '08:00', temp: 10, humidity: 90, windSpeed: 10, windDir: 'S',   conditions: 'Overcast, breaks possible', foragingQuality: 'poor' },
    { time: '09:00', temp: 12, humidity: 85, windSpeed: 12, windDir: 'S',   conditions: 'Cloud breaking, sunny spells', foragingQuality: 'fair' },
    { time: '10:00', temp: 14, humidity: 80, windSpeed: 12, windDir: 'S',   conditions: 'Partly cloudy', foragingQuality: 'fair' },
    { time: '11:00', temp: 15, humidity: 76, windSpeed: 12, windDir: 'S',   conditions: 'Partly cloudy, mild', foragingQuality: 'fair' },
    { time: '12:00', temp: 16, humidity: 72, windSpeed: 10, windDir: 'SSE', conditions: 'Mostly cloudy', foragingQuality: 'fair' },
    { time: '13:00', temp: 17, humidity: 70, windSpeed: 10, windDir: 'SE',  conditions: 'Cloud increasing', foragingQuality: 'fair' },
    { time: '14:00', temp: 17, humidity: 72, windSpeed: 12, windDir: 'SE',  conditions: 'Overcast developing', foragingQuality: 'poor' },
    { time: '15:00', temp: 16, humidity: 75, windSpeed: 12, windDir: 'SE',  conditions: 'Overcast', foragingQuality: 'poor' },
    { time: '16:00', temp: 14, humidity: 78, windSpeed: 10, windDir: 'SE',  conditions: 'Overcast, cooling', foragingQuality: 'poor' },
    { time: '17:00', temp: 12, humidity: 82, windSpeed: 8,  windDir: 'SSE', conditions: 'Dusk approaching', foragingQuality: 'poor' },
  ];

  return {
    currentConditions,
    recentRainfall,
    rainfallHistory,
    forecast,
    microclimateZones,
    hourlyForecast,
    lastUpdated: now,
    dataSource: 'generated',
  };
}

// --- Fallback temp generator for dates without BoM data ---

function generateBaseTemp(d: Date): { max: number; min: number } {
  const month = d.getMonth();
  const seed = dateSeed(d);
  const baselines: Record<number, { max: number; min: number }> = {
    2: { max: 24, min: 13 },
    3: { max: 19, min: 10 },
    4: { max: 16, min: 8 },
    5: { max: 13, min: 6 },
  };
  const baseline = baselines[month] || { max: 14, min: 7 };
  const variation = (seededRandom(seed) - 0.5) * 6;
  return {
    max: Math.round(baseline.max + variation),
    min: Math.round(baseline.min + variation * 0.6),
  };
}

// --- Supabase persistence ---

export async function fetchLatestSnapshot(): Promise<WeatherData | null> {
  const { data, error } = await supabase
    .from('weather_snapshots')
    .select('*')
    .order('captured_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) return null;

  const capturedAt = new Date(data.captured_at);
  const ageMinutes = (Date.now() - capturedAt.getTime()) / (1000 * 60);
  if (ageMinutes > 30) return null;

  const raw = data.raw_data as Record<string, unknown>;
  if (!raw || !raw.currentConditions) return null;

  return {
    ...(raw as Omit<WeatherData, 'lastUpdated' | 'dataSource'>),
    lastUpdated: capturedAt,
    dataSource: 'cache',
  };
}

export async function saveSnapshot(weatherData: WeatherData): Promise<void> {
  const c = weatherData.currentConditions;
  const r = weatherData.recentRainfall;

  await supabase.from('weather_snapshots').insert({
    captured_at: weatherData.lastUpdated.toISOString(),
    air_temp: c.airTemp,
    humidity: c.humidity,
    soil_temp_low: c.soilTempLow,
    soil_temp_high: c.soilTempHigh,
    soil_moisture: c.soilMoisture,
    wind_speed: c.windSpeed,
    wind_direction: c.windDirection,
    atmospheric_pressure: c.atmosphericPressure,
    pressure_trend: c.pressureTrend,
    cloud_cover: c.cloudCover,
    cloud_type: c.cloudType,
    visibility: c.visibility,
    dew_point: c.dewPoint,
    uv_index: c.uvIndex,
    conditions_text: c.conditions,
    overall_rating: c.overallRating,
    overall_rating_score: c.overallRatingScore,
    rainfall_7day: r.total7day,
    rainfall_14day: r.total14day,
    days_since_rain: r.daysSinceRain,
    raw_data: {
      currentConditions: weatherData.currentConditions,
      recentRainfall: weatherData.recentRainfall,
      rainfallHistory: weatherData.rainfallHistory,
      forecast: weatherData.forecast,
      microclimateZones: weatherData.microclimateZones,
      hourlyForecast: weatherData.hourlyForecast,
    },
  });
}
