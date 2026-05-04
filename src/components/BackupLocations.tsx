import { MapPin, ExternalLink, Bookmark } from 'lucide-react';
import { backupLocations } from '../data/locations';

export default function BackupLocations() {
  return (
    <section>
      <div className="flex items-center gap-2 mb-4">
        <Bookmark className="w-5 h-5 text-stone-500" />
        <h2 className="text-lg font-bold text-stone-800 tracking-tight">Backup Locations</h2>
      </div>
      <p className="text-sm text-stone-500 mb-4">
        If your primary sites are unproductive or have been recently picked over, consider these alternatives.
      </p>
      <div className="space-y-3">
        {backupLocations.map((loc) => (
          <div key={loc.name} className="bg-white rounded-xl border border-stone-100 shadow-sm p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-sm font-bold text-stone-800 leading-tight">{loc.name}</h3>
              <a
                href={loc.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700 font-medium shrink-0 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                Map
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="text-xs font-mono text-stone-400 mt-0.5 mb-2">
              {loc.coordinates.lat.toFixed(4)}°S, {loc.coordinates.lng.toFixed(4)}°E
            </p>
            <p className="text-sm text-stone-600 leading-relaxed mb-2">{loc.why}</p>
            <div className="bg-stone-50 rounded-lg p-2.5">
              <p className="text-xs text-stone-500 leading-relaxed">
                <span className="font-semibold text-stone-600">Directions: </span>
                {loc.directions}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
