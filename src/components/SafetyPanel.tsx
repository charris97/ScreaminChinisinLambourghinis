import { ShieldAlert, MapPin, Leaf, Scale } from 'lucide-react';
import { safetyGuidelines } from '../data/conditions';

const iconMap: Record<string, React.ReactNode> = {
  'shield-alert': <ShieldAlert className="w-5 h-5" />,
  'map-pin': <MapPin className="w-5 h-5" />,
  leaf: <Leaf className="w-5 h-5" />,
  scale: <Scale className="w-5 h-5" />,
};

const categoryColors: Record<string, { bg: string; icon: string; badge: string; dot: string }> = {
  Identification: { bg: 'bg-red-50 border-red-100', icon: 'text-red-600', badge: 'bg-red-100 text-red-700', dot: 'bg-red-500' },
  'Field Safety': { bg: 'bg-amber-50 border-amber-100', icon: 'text-amber-600', badge: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
  'Sustainable Harvesting': { bg: 'bg-emerald-50 border-emerald-100', icon: 'text-emerald-700', badge: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500' },
  'Legal & Access': { bg: 'bg-blue-50 border-blue-100', icon: 'text-blue-700', badge: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500' },
};

export default function SafetyPanel() {
  return (
    <section>
      <h2 className="text-lg font-bold text-stone-800 tracking-tight mb-1">Safety & Sustainability</h2>
      <p className="text-sm text-stone-500 mb-5">
        Responsible foraging protects both foragers and future harvests. These guidelines are non-negotiable.
      </p>
      <div className="space-y-4">
        {safetyGuidelines.map((section) => {
          const colors = categoryColors[section.category];
          return (
            <div key={section.category} className={`rounded-xl border p-4 ${colors.bg}`}>
              <div className="flex items-center gap-2 mb-3">
                <span className={colors.icon}>{iconMap[section.icon]}</span>
                <h3 className="font-bold text-stone-800">{section.category}</h3>
                {section.category === 'Identification' && (
                  <span className="ml-auto text-xs font-bold bg-red-500 text-white px-2 py-0.5 rounded-full">
                    CRITICAL
                  </span>
                )}
              </div>
              <ul className="space-y-2">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-stone-700">
                    <div className={`w-1.5 h-1.5 rounded-full ${colors.dot} mt-1.5 shrink-0`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
