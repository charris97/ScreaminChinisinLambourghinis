export interface WeatherDay {
  date: string;
  rainfall: number;
  maxTemp: number;
  minTemp: number;
}

export interface CurrentConditions {
  date: string;
  airTemp: number;
  humidity: number;
  soilTempLow: number;
  soilTempHigh: number;
  soilMoisture: 'dry' | 'low' | 'optimal' | 'saturated';
  windSpeed: number;
  windDirection: string;
  conditions: string;
  overallRating: 'poor' | 'fair' | 'good' | 'excellent';
  overallRatingScore: number;
  season: string;
  seasonNote: string;
  atmosphericPressure: number;
  pressureTrend: 'rising' | 'falling' | 'steady';
  cloudCover: number;
  cloudType: string;
  visibility: number;
  dewPoint: number;
  uvIndex: number;
  sunrise: string;
  sunset: string;
}

export interface RecentRainfall {
  total7day: number;
  total14day: number;
  lastRainDate: string;
  lastRainAmount: number;
  daysSinceRain: number;
}

export interface ForecastDay {
  date: string;
  label: string;
  maxTemp: number;
  minTemp: number;
  rainfall: number;
  conditions: string;
  foragingOutlook: 'poor' | 'fair' | 'good' | 'excellent';
  humidity: number;
  windSpeed: number;
  pressure: number;
}

export interface MicroclimateZone {
  name: string;
  elevationRange: string;
  currentTemp: number;
  soilTemp: string;
  humidity: number;
  conditions: string;
  foragingRating: 'poor' | 'fair' | 'good' | 'excellent';
  notes: string;
}

export interface HourlyForecast {
  time: string;
  temp: number;
  humidity: number;
  windSpeed: number;
  windDir: string;
  conditions: string;
  foragingQuality: 'best' | 'good' | 'fair' | 'poor';
}

// April 22, 2026 — Autumn in Adelaide Hills, prime Porcini season
export const currentConditions: CurrentConditions = {
  date: '22 April 2026',
  airTemp: 14,
  humidity: 78,
  soilTempLow: 12,
  soilTempHigh: 15,
  soilMoisture: 'optimal',
  windSpeed: 12,
  windDirection: 'NW',
  conditions: 'Partly cloudy with morning mist in gullies',
  overallRating: 'excellent',
  overallRatingScore: 91,
  season: 'Autumn — Peak Porcini Season',
  seasonNote:
    'Mid-April to early June is the primary fruiting window for Boletus edulis in the Adelaide Hills. Current phenological timing aligns with optimal conditions: deciduous oaks have shed first leaves, soil temperatures are dropping into the ideal 10–15°C range, and autumn rainfall has begun to re-wet the substrate.',
  atmosphericPressure: 1021,
  pressureTrend: 'rising',
  cloudCover: 45,
  cloudType: 'Cumulus stratocumulus mix — partial canopy with breaks',
  visibility: 12,
  dewPoint: 10,
  uvIndex: 3,
  sunrise: '06:43',
  sunset: '17:38',
};

export const recentRainfall: RecentRainfall = {
  total7day: 28,
  total14day: 41,
  lastRainDate: '19 April 2026',
  lastRainAmount: 18,
  daysSinceRain: 3,
};

export const rainfallHistory: WeatherDay[] = [
  { date: '9 Apr', rainfall: 0, maxTemp: 19, minTemp: 10 },
  { date: '10 Apr', rainfall: 0, maxTemp: 22, minTemp: 11 },
  { date: '11 Apr', rainfall: 2, maxTemp: 17, minTemp: 9 },
  { date: '12 Apr', rainfall: 13, maxTemp: 14, minTemp: 8 },
  { date: '13 Apr', rainfall: 8, maxTemp: 13, minTemp: 7 },
  { date: '14 Apr', rainfall: 0, maxTemp: 15, minTemp: 8 },
  { date: '15 Apr', rainfall: 0, maxTemp: 18, minTemp: 9 },
  { date: '16 Apr', rainfall: 0, maxTemp: 20, minTemp: 10 },
  { date: '17 Apr', rainfall: 0, maxTemp: 21, minTemp: 11 },
  { date: '18 Apr', rainfall: 0, maxTemp: 19, minTemp: 10 },
  { date: '19 Apr', rainfall: 18, maxTemp: 15, minTemp: 9 },
  { date: '20 Apr', rainfall: 7, maxTemp: 14, minTemp: 8 },
  { date: '21 Apr', rainfall: 3, maxTemp: 13, minTemp: 7 },
  { date: '22 Apr', rainfall: 0, maxTemp: 14, minTemp: 7 },
];

export const forecast: ForecastDay[] = [
  {
    date: '22 Apr',
    label: 'Today',
    maxTemp: 14,
    minTemp: 7,
    rainfall: 0,
    conditions: 'Partly cloudy',
    foragingOutlook: 'excellent',
    humidity: 78,
    windSpeed: 12,
    pressure: 1021,
  },
  {
    date: '23 Apr',
    label: 'Tomorrow',
    maxTemp: 16,
    minTemp: 8,
    rainfall: 0,
    conditions: 'Mostly sunny',
    foragingOutlook: 'excellent',
    humidity: 72,
    windSpeed: 8,
    pressure: 1023,
  },
  {
    date: '24 Apr',
    label: 'Thu',
    maxTemp: 17,
    minTemp: 9,
    rainfall: 0,
    conditions: 'Sunny',
    foragingOutlook: 'good',
    humidity: 65,
    windSpeed: 10,
    pressure: 1020,
  },
  {
    date: '25 Apr',
    label: 'Fri',
    maxTemp: 15,
    minTemp: 8,
    rainfall: 4,
    conditions: 'Showers',
    foragingOutlook: 'fair',
    humidity: 82,
    windSpeed: 18,
    pressure: 1015,
  },
  {
    date: '26 Apr',
    label: 'Sat',
    maxTemp: 13,
    minTemp: 7,
    rainfall: 12,
    conditions: 'Rain',
    foragingOutlook: 'fair',
    humidity: 90,
    windSpeed: 22,
    pressure: 1008,
  },
  {
    date: '27 Apr',
    label: 'Sun',
    maxTemp: 15,
    minTemp: 8,
    rainfall: 2,
    conditions: 'Showers clearing',
    foragingOutlook: 'good',
    humidity: 80,
    windSpeed: 15,
    pressure: 1012,
  },
  {
    date: '28 Apr',
    label: 'Mon',
    maxTemp: 17,
    minTemp: 9,
    rainfall: 0,
    conditions: 'Partly cloudy',
    foragingOutlook: 'excellent',
    humidity: 70,
    windSpeed: 10,
    pressure: 1018,
  },
];

export const microclimateZones: MicroclimateZone[] = [
  {
    name: 'Ridge Crests (500–520m)',
    elevationRange: 'Summertown, Norton Summit ridge',
    currentTemp: 11,
    soilTemp: '11–13°C',
    humidity: 82,
    conditions: 'Cool, misty. Light fog clearing by 8am. Wind chill factor at exposed ridge tops.',
    foragingRating: 'excellent',
    notes: 'Coldest zone — ideal soil temperatures. Pine sites at this elevation are the most reliable. Mist indicates high ambient moisture. Wind chill makes it feel closer to 8°C — dress warmly.',
  },
  {
    name: 'Upper Slopes (430–500m)',
    elevationRange: 'Lenswood, Crafers West, Norton Summit gullies',
    currentTemp: 13,
    soilTemp: '12–14°C',
    humidity: 78,
    conditions: 'Partly cloudy. Morning mist in sheltered gullies. Light NW breeze.',
    foragingRating: 'excellent',
    notes: 'The sweet spot for oak-associated Porcini. Soil temperatures are in the ideal range. Gully positions retain moisture from last week\'s rain. This is the most productive elevation band today.',
  },
  {
    name: 'Mid Slopes (380–430m)',
    elevationRange: 'Basket Range, Stirling, Piccadilly',
    currentTemp: 14,
    soilTemp: '14–15°C',
    humidity: 75,
    conditions: 'Partly cloudy. Mist clearing earlier than upper slopes. Moderate NW wind in exposed positions.',
    foragingRating: 'good',
    notes: 'Slightly warmer soil at the upper margin of the ideal range. Still productive, especially in south-facing gullies and creek corridors where cold air pools. Stirling sites are heavily foraged.',
  },
  {
    name: 'Lower Valleys (300–380m)',
    elevationRange: 'Lobethal, Mylor, Kuitpo, Hahndorf',
    currentTemp: 16,
    soilTemp: '16–17°C',
    humidity: 70,
    conditions: 'Mostly sunny. Mist cleared. Warmer and drier than higher elevations.',
    foragingRating: 'fair',
    notes: 'Soil temperatures are above the ideal fruiting range for April. These sites will improve as autumn progresses into May. Creek corridors and deeply shaded gullies are the only viable micro-sites at this elevation today.',
  },
];

export const hourlyForecast: HourlyForecast[] = [
  { time: '06:00', temp: 7, humidity: 88, windSpeed: 5, windDir: 'NW', conditions: 'Fog/mist in gullies', foragingQuality: 'best' },
  { time: '07:00', temp: 8, humidity: 85, windSpeed: 6, windDir: 'NW', conditions: 'Mist clearing on ridges', foragingQuality: 'best' },
  { time: '08:00', temp: 10, humidity: 82, windSpeed: 8, windDir: 'NW', conditions: 'Partly cloudy, mist in gullies', foragingQuality: 'best' },
  { time: '09:00', temp: 12, humidity: 78, windSpeed: 10, windDir: 'NW', conditions: 'Partly cloudy', foragingQuality: 'good' },
  { time: '10:00', temp: 13, humidity: 75, windSpeed: 12, windDir: 'NW', conditions: 'Partly cloudy', foragingQuality: 'good' },
  { time: '11:00', temp: 14, humidity: 72, windSpeed: 14, windDir: 'NW', conditions: 'Partly cloudy, mild', foragingQuality: 'good' },
  { time: '12:00', temp: 14, humidity: 70, windSpeed: 14, windDir: 'NW', conditions: 'Mostly cloudy', foragingQuality: 'fair' },
  { time: '13:00', temp: 14, humidity: 68, windSpeed: 12, windDir: 'NW', conditions: 'Cloud increasing', foragingQuality: 'fair' },
  { time: '14:00', temp: 14, humidity: 68, windSpeed: 12, windDir: 'W', conditions: 'Overcast developing', foragingQuality: 'fair' },
  { time: '15:00', temp: 13, humidity: 70, windSpeed: 10, windDir: 'W', conditions: 'Overcast', foragingQuality: 'poor' },
  { time: '16:00', temp: 12, humidity: 72, windSpeed: 8, windDir: 'W', conditions: 'Overcast, cooling', foragingQuality: 'poor' },
  { time: '17:00', temp: 10, humidity: 78, windSpeed: 6, windDir: 'SW', conditions: 'Dusk approaching', foragingQuality: 'poor' },
];

export const safetyGuidelines = [
  {
    category: 'Identification',
    icon: 'shield-alert',
    items: [
      'Never consume a mushroom you cannot identify with 100% certainty',
      'Boletus edulis has a white to pale-brown pore surface (not red). Discard any bolete with red or orange pores immediately — Rubroboletus species are dangerously toxic',
      'The cap ranges from light tan to dark chestnut-brown. The stipe has a distinctive fine white reticulation (net pattern) near the apex',
      'When cut, the flesh should remain white or pale cream — never blue. Bluing boletes should not be consumed without expert verification',
      'Use multiple references and preferably have an expert verify your first few finds',
    ],
  },
  {
    category: 'Field Safety',
    icon: 'map-pin',
    items: [
      'Always tell someone where you are going and your expected return time',
      'Download offline maps before heading out — mobile coverage is patchy in gullies',
      'Wear sturdy, waterproof boots; gully terrain is uneven and slippery after rain',
      'Carry water, a first aid kit, and a fully charged phone',
      'Be aware of snakes warming in sunny patches — spring and autumn both carry risk in SA',
    ],
  },
  {
    category: 'Sustainable Harvesting',
    icon: 'leaf',
    items: [
      'Cut the stipe cleanly with a knife — do not pull, which damages mycelium',
      'Use a wicker or mesh basket to allow spore dispersal as you walk',
      'Harvest only mature specimens with fully-formed caps; leave pins to develop',
      'Take no more than 1kg per person per outing',
      'Cover your harvest sites lightly with leaf litter to protect exposed mycelium',
      'Do not share precise GPS locations publicly — over-foraging destroys sites',
    ],
  },
  {
    category: 'Legal & Access',
    icon: 'scale',
    items: [
      'Harvesting is permitted on road verges and roadside reserves',
      'National Parks and Conservation Parks (including Cleland) prohibit plant and fungal collection',
      'Always seek landowner permission before entering private property',
      'Do not cross fences or remove gates to access foraging sites',
      'Respect other users of public land',
    ],
  },
];

export const identificationNotes = {
  cap: 'Convex to broadly cushion-shaped, 5–25cm. Surface dry to slightly tacky; colour ranges from buff-tan through chestnut-brown to dark mahogany depending on age and light exposure.',
  pores: 'White when young, becoming cream then yellow-green with age. Pores are fine and circular. NEVER harvest any bolete with red, orange, or pink pores.',
  stipe: 'Stout and bulbous at the base, 5–20cm tall. Pale brown to whitish. Covered in a distinctive fine white net (reticulum) especially in the upper third.',
  flesh: 'White, firm, and unchanging when cut. Mild, pleasant, nutty aroma. No bluing. Taste mild, slightly nutty.',
  sporeprint: 'Olive-brown',
  lookalikes: [
    { name: 'Rubroboletus satanas (Satan\'s Bolete)', danger: 'DEADLY', distinction: 'Red pores and stipe base. Smells fetid. Causes severe GI poisoning. Any bolete with red pores must be discarded.' },
    { name: 'Tylopilus felleus (Bitter Bolete)', danger: 'Not toxic, but inedible', distinction: 'Very bitter taste. Pink-tinged pores in maturity. Reticulation is darker than flesh colour.' },
    { name: 'Suillus species', danger: 'Not toxic, edible but inferior', distinction: 'Slimy cap surface, larger pores, often with partial veil remnants. Associated exclusively with pine.' },
  ],
};
