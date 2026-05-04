import { useState } from 'react';
import { WeatherProvider } from './hooks/WeatherContext';
import Header from './components/Header';
import RefreshBar from './components/RefreshBar';
import ConditionsPanel from './components/ConditionsPanel';
import WeatherAnalysis from './components/WeatherAnalysis';
import LocationCard from './components/LocationCard';
import BackupLocations from './components/BackupLocations';
import SafetyPanel from './components/SafetyPanel';
import IdentificationPanel from './components/IdentificationPanel';
import { primaryLocations } from './data/locations';
import { MapPin, CloudRain, ShieldCheck, BookOpen, BarChart3 } from 'lucide-react';

type Tab = 'locations' | 'weather' | 'conditions' | 'safety' | 'identification';

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'locations', label: 'Locations', icon: <MapPin className="w-4 h-4" /> },
  { id: 'weather', label: 'Weather', icon: <BarChart3 className="w-4 h-4" /> },
  { id: 'conditions', label: 'Conditions', icon: <CloudRain className="w-4 h-4" /> },
  { id: 'safety', label: 'Safety', icon: <ShieldCheck className="w-4 h-4" /> },
  { id: 'identification', label: 'ID Guide', icon: <BookOpen className="w-4 h-4" /> },
];

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>('locations');

  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      <Header />
      <RefreshBar />

      {/* Sticky tab nav */}
      <div className="sticky top-0 z-30 bg-white border-b border-stone-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <nav className="flex gap-0 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-3.5 text-sm font-semibold border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-emerald-600 text-emerald-700'
                    : 'border-transparent text-stone-500 hover:text-stone-700 hover:border-stone-300'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'locations' && (
          <div className="space-y-8">
            {/* Daily summary */}
            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
              <h2 className="text-lg font-bold text-stone-800 mb-2">Today's Foraging Summary</h2>
              <p className="text-sm text-stone-600 leading-relaxed">
                A major rain event (54mm on 3–4 May) has saturated the entire Adelaide Hills. Ground conditions are
                currently <strong>too wet</strong> for productive Porcini foraging — the substrate needs 2–3 more days
                of drying. The post-rain fruiting window is expected to open around <strong>8–9 May (Thu–Fri)</strong>,
                which will be the best foraging period of the week. Sandy, well-drained sites (Kuitpo, Lobethal) will
                be first to reach optimal moisture. Check the Weather tab for the full forecast.
              </p>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { label: 'Today', value: 'Too wet', sub: 'Ground saturated after 54mm rain' },
                  { label: 'Best Window', value: '8–9 May', sub: 'Thu–Fri post-rain drying' },
                  { label: 'Rain (7 days)', value: '55mm', sub: 'Major recharge event' },
                  { label: 'First Sites Dry', value: 'Kuitpo, Lobethal', sub: 'Sandy soils drain fastest' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-stone-50 rounded-xl p-3">
                    <div className="text-xs text-stone-500 mb-0.5">{stat.label}</div>
                    <div className="text-sm font-bold text-stone-800">{stat.value}</div>
                    <div className="text-xs text-stone-400">{stat.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Primary locations */}
            <div>
              <h2 className="text-lg font-bold text-stone-800 tracking-tight mb-1">
                Recommended Foraging Sites
              </h2>
              <p className="text-sm text-stone-500 mb-4">
                8 sites ranked by foraging potential. Each includes habitat details, accessibility, and safety considerations.
              </p>
              <div className="space-y-4">
                {primaryLocations.map((location) => (
                  <LocationCard key={location.id} location={location} />
                ))}
              </div>
            </div>

            {/* Backup locations */}
            <BackupLocations />

            {/* Timing guide */}
            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
              <h2 className="text-lg font-bold text-stone-800 mb-4">Optimal Timing Today</h2>
              <div className="space-y-3">
                {[
                  {
                    time: '5:30 – 7:30am',
                    label: 'Pre-dawn to Sunrise',
                    note: 'Drive to your primary site. Arrive as light breaks to cover maximum ground before other foragers.',
                    quality: 'best',
                  },
                  {
                    time: '7:30 – 10:00am',
                    label: 'Early Morning',
                    note: 'Peak foraging window. Morning mist and cool temperatures are ideal. Mushrooms are at their freshest.',
                    quality: 'best',
                  },
                  {
                    time: '10:00am – 1:00pm',
                    label: 'Mid-Morning',
                    note: 'Still productive. Check backup locations if primary sites have been visited by earlier foragers.',
                    quality: 'good',
                  },
                  {
                    time: '1:00 – 4:00pm',
                    label: 'Afternoon',
                    note: 'Diminishing returns as sun warms soil and other foragers have passed. Not recommended for primary sites.',
                    quality: 'fair',
                  },
                ].map((slot) => (
                  <div key={slot.time} className="flex items-start gap-4">
                    <div className="w-32 shrink-0 text-xs font-mono text-stone-500 pt-0.5">{slot.time}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            slot.quality === 'best'
                              ? 'bg-emerald-500'
                              : slot.quality === 'good'
                              ? 'bg-lime-500'
                              : 'bg-amber-400'
                          }`}
                        />
                        <span className="text-sm font-semibold text-stone-800">{slot.label}</span>
                      </div>
                      <p className="text-xs text-stone-500 leading-relaxed">{slot.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'weather' && <WeatherAnalysis />}
        {activeTab === 'conditions' && <ConditionsPanel />}
        {activeTab === 'safety' && <SafetyPanel />}
        {activeTab === 'identification' && <IdentificationPanel />}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-stone-700">Adelaide Hills Porcini Forecast</p>
              <p className="text-xs text-stone-400 mt-1">
                Live weather data with automatic refresh. Analysis based on local conditions, elevation modelling, and mycological expertise.
              </p>
            </div>
            <div className="text-xs text-stone-400 text-left sm:text-right leading-relaxed max-w-xs">
              <strong className="text-stone-600">Disclaimer:</strong> Never consume any wild mushroom without absolute positive identification. This report provides guidance only — foragers assume full responsibility for safe identification and legal access.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <WeatherProvider>
      <AppContent />
    </WeatherProvider>
  );
}
