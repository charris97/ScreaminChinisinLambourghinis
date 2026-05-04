import { useState } from 'react';
import {
  MapPin,
  Clock,
  TreePine,
  Users,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  CheckCircle,
  Mountain,
  Layers,
  Droplets,
  Sun,
  Accessibility,
  Car,
  Footprints,
  AlertTriangle,
  ShieldCheck,
} from 'lucide-react';
import type { Location } from '../data/locations';

interface Props {
  location: Location;
}

const rankBadge: Record<number, { label: string; bg: string; text: string }> = {
  1: { label: '#1 Pick', bg: 'bg-amber-500', text: 'text-white' },
  2: { label: '#2 Pick', bg: 'bg-stone-600', text: 'text-white' },
  3: { label: '#3 Pick', bg: 'bg-stone-400', text: 'text-white' },
  4: { label: '#4', bg: 'bg-stone-300', text: 'text-stone-700' },
  5: { label: '#5', bg: 'bg-stone-300', text: 'text-stone-700' },
  6: { label: '#6', bg: 'bg-stone-300', text: 'text-stone-700' },
  7: { label: '#7', bg: 'bg-stone-300', text: 'text-stone-700' },
  8: { label: '#8', bg: 'bg-stone-300', text: 'text-stone-700' },
};

const pressureConfig = {
  low: { label: 'Low pressure', color: 'text-emerald-600', dot: 'bg-emerald-500' },
  moderate: { label: 'Moderate pressure', color: 'text-amber-600', dot: 'bg-amber-500' },
  high: { label: 'High pressure', color: 'text-red-600', dot: 'bg-red-500' },
};

const timingConfig = {
  'early-morning': { label: 'Before 8am', detail: 'Pre-dawn arrival recommended' },
  morning: { label: 'Morning (8am–12pm)', detail: 'Mid-morning is the sweet spot' },
  afternoon: { label: 'Afternoon', detail: 'Afternoon window' },
  'all-day': { label: 'All day', detail: 'Conditions suitable throughout' },
};

const difficultyConfig = {
  easy: { label: 'Easy', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  moderate: { label: 'Moderate', color: 'text-amber-600', bg: 'bg-amber-50' },
  strenuous: { label: 'Strenuous', color: 'text-red-600', bg: 'bg-red-50' },
};

const confidenceColor = (score: number) => {
  if (score >= 85) return 'bg-emerald-500';
  if (score >= 70) return 'bg-lime-500';
  if (score >= 55) return 'bg-amber-400';
  return 'bg-red-400';
};

const confidenceLabel = (score: number) => {
  if (score >= 85) return 'High';
  if (score >= 70) return 'Good';
  if (score >= 55) return 'Moderate';
  return 'Low';
};

const cardBorder: Record<number, string> = {
  1: 'border-amber-200 ring-1 ring-amber-100',
  2: 'border-stone-200',
  3: 'border-stone-200',
};

export default function LocationCard({ location }: Props) {
  const [expanded, setExpanded] = useState(location.rank === 1);
  const badge = rankBadge[location.rank];
  const pressure = pressureConfig[location.foragingPressure];
  const timing = timingConfig[location.bestTiming];
  const difficulty = difficultyConfig[location.accessibility.difficulty];
  const borderClass = cardBorder[location.rank] || 'border-stone-200';

  return (
    <div
      className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-shadow hover:shadow-md ${borderClass}`}
    >
      {/* Card header */}
      <div className="p-5 pb-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${badge.bg} ${badge.text}`}
            >
              {badge.label}
            </span>
            <span className="text-xs text-stone-400 capitalize">{location.accessType} access</span>
            <span className={`inline-flex items-center gap-1 text-xs font-semibold ${difficulty.color} ${difficulty.bg} px-2 py-0.5 rounded-full`}>
              <Footprints className="w-3 h-3" />
              {difficulty.label}
            </span>
          </div>
          <a
            href={location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700 font-medium shrink-0 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5" />
            Map
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <h3 className="text-lg font-bold text-stone-900 leading-tight mb-1">{location.name}</h3>
        <p className="text-xs text-stone-500 font-mono">
          {location.coordinates.lat.toFixed(4)}°S, {location.coordinates.lng.toFixed(4)}°E · {location.elevation}m elevation
        </p>
      </div>

      {/* Metrics row */}
      <div className="px-5 pb-4 grid grid-cols-3 gap-3">
        {/* Confidence */}
        <div className="bg-stone-50 rounded-xl p-3">
          <div className="text-xs text-stone-500 mb-1">Confidence</div>
          <div className="flex items-center gap-1.5">
            <div className="text-lg font-bold text-stone-800">{location.confidenceScore}%</div>
            <span className="text-[10px] text-stone-400">{confidenceLabel(location.confidenceScore)}</span>
          </div>
          <div className="w-full bg-stone-200 rounded-full h-1.5 mt-1.5">
            <div
              className={`${confidenceColor(location.confidenceScore)} h-1.5 rounded-full`}
              style={{ width: `${location.confidenceScore}%` }}
            />
          </div>
        </div>

        {/* Timing */}
        <div className="bg-stone-50 rounded-xl p-3">
          <div className="text-xs text-stone-500 mb-1 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Best time
          </div>
          <div className="text-xs font-semibold text-stone-700 leading-tight">{timing.label}</div>
          <div className="text-[10px] text-stone-400 mt-0.5">{timing.detail}</div>
        </div>

        {/* Foraging pressure */}
        <div className="bg-stone-50 rounded-xl p-3">
          <div className="text-xs text-stone-500 mb-1 flex items-center gap-1">
            <Users className="w-3 h-3" />
            Pressure
          </div>
          <div className={`flex items-center gap-1.5 text-xs font-semibold ${pressure.color}`}>
            <div className={`w-1.5 h-1.5 rounded-full ${pressure.dot}`} />
            <span className="capitalize">{location.foragingPressure}</span>
          </div>
        </div>
      </div>

      {/* Host trees */}
      <div className="px-5 pb-4">
        <div className="flex items-start gap-2">
          <TreePine className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
          <div className="flex flex-wrap gap-1.5">
            {location.hostTrees.map((tree) => (
              <span
                key={tree}
                className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full px-2.5 py-0.5"
              >
                {tree}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Expandable details */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-3 bg-stone-50 border-t border-stone-100 text-sm font-medium text-stone-600 hover:bg-stone-100 transition-colors"
      >
        <span>{expanded ? 'Hide details' : 'Show rationale, habitat & access details'}</span>
        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {expanded && (
        <div className="border-t border-stone-100 divide-y divide-stone-100">
          {/* Rationale */}
          <div className="p-5">
            <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Why This Spot Today</h4>
            <p className="text-sm text-stone-700 leading-relaxed">{location.rationale}</p>
          </div>

          {/* Habitat features */}
          <div className="p-5">
            <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Mountain className="w-3.5 h-3.5" />
              Habitat Features
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: <Sun className="w-3.5 h-3.5 text-amber-500" />, label: 'Aspect', value: location.habitatFeatures.aspect },
                { icon: <Layers className="w-3.5 h-3.5 text-stone-500" />, label: 'Soil', value: location.habitatFeatures.soilType },
                { icon: <TreePine className="w-3.5 h-3.5 text-emerald-500" />, label: 'Canopy', value: location.habitatFeatures.canopyCover },
                { icon: <Droplets className="w-3.5 h-3.5 text-blue-500" />, label: 'Water', value: location.habitatFeatures.waterProximity },
              ].map((item) => (
                <div key={item.label} className="bg-stone-50 rounded-lg p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-600 mb-1">
                    {item.icon}
                    {item.label}
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Accessibility */}
          <div className="p-5">
            <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Accessibility className="w-3.5 h-3.5" />
              Accessibility
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-stone-50 rounded-lg p-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-600 mb-1">
                  <Footprints className="w-3.5 h-3.5" />
                  Difficulty
                </div>
                <p className={`text-sm font-bold ${difficulty.color}`}>{difficulty.label}</p>
              </div>
              <div className="bg-stone-50 rounded-lg p-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-600 mb-1">
                  <Car className="w-3.5 h-3.5" />
                  Parking
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">{location.accessibility.parking}</p>
              </div>
              <div className="bg-stone-50 rounded-lg p-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-600 mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Walk
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">{location.accessibility.walkDistance}</p>
              </div>
              <div className="bg-stone-50 rounded-lg p-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-600 mb-1">
                  <Mountain className="w-3.5 h-3.5" />
                  Terrain
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">{location.accessibility.terrain}</p>
              </div>
            </div>
          </div>

          {/* Directions */}
          <div className="p-5">
            <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Getting There</h4>
            <p className="text-sm text-stone-700 leading-relaxed">{location.directions}</p>
          </div>

          {/* On-site indicators */}
          <div className="p-5">
            <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">On-Site Indicators to Look For</h4>
            <ul className="space-y-2">
              {location.onSiteIndicators.map((indicator, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-stone-700">
                  <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  {indicator}
                </li>
              ))}
            </ul>
          </div>

          {/* Safety considerations */}
          {location.safetyConsiderations.length > 0 && (
            <div className="p-5">
              <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                Safety Considerations
              </h4>
              <ul className="space-y-2">
                {location.safetyConsiderations.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-stone-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Permissions */}
          <div className="p-5 bg-blue-50">
            <h4 className="text-xs font-bold text-blue-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Access & Permissions
            </h4>
            <p className="text-sm text-blue-800 leading-relaxed">{location.permissionsRequired}</p>
          </div>

          {/* Field notes */}
          <div className="p-5 bg-amber-50">
            <h4 className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-2">Field Notes</h4>
            <p className="text-sm text-amber-800 leading-relaxed">{location.notes}</p>
          </div>
        </div>
      )}
    </div>
  );
}
