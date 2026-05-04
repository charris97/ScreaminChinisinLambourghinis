import { AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { identificationNotes } from '../data/conditions';

const dangerColors: Record<string, string> = {
  DEADLY: 'bg-red-100 border-red-200 text-red-800',
  'Not toxic, but inedible': 'bg-amber-100 border-amber-200 text-amber-800',
  'Not toxic, edible but inferior': 'bg-stone-100 border-stone-200 text-stone-700',
};

const dangerBadge: Record<string, string> = {
  DEADLY: 'bg-red-600 text-white',
  'Not toxic, but inedible': 'bg-amber-500 text-white',
  'Not toxic, edible but inferior': 'bg-stone-400 text-white',
};

interface FeatureRowProps {
  label: string;
  value: string;
  positive?: boolean;
}

function FeatureRow({ label, value, positive = true }: FeatureRowProps) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-stone-100 last:border-0">
      <div className="w-20 shrink-0">
        <span className="text-xs font-bold text-stone-500 uppercase tracking-wide">{label}</span>
      </div>
      <div className="flex items-start gap-2 flex-1">
        {positive ? (
          <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
        ) : (
          <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
        )}
        <p className="text-sm text-stone-700 leading-snug">{value}</p>
      </div>
    </div>
  );
}

export default function IdentificationPanel() {
  return (
    <section>
      <h2 className="text-lg font-bold text-stone-800 tracking-tight mb-1">Identification Guide</h2>
      <p className="text-sm text-stone-500 mb-5">
        <em>Boletus edulis</em> (Porcini / Penny Bun / Cep) — key identification features and dangerous lookalikes.
      </p>

      {/* Main ID features */}
      <div className="bg-white rounded-xl border border-stone-100 shadow-sm mb-4">
        <div className="p-4 border-b border-stone-100 bg-stone-50 rounded-t-xl">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-stone-500" />
            <h3 className="text-sm font-bold text-stone-700">Key Identification Features</h3>
          </div>
        </div>
        <div className="px-4">
          <FeatureRow label="Cap" value={identificationNotes.cap} />
          <FeatureRow label="Pores" value={identificationNotes.pores} />
          <FeatureRow label="Stipe" value={identificationNotes.stipe} />
          <FeatureRow label="Flesh" value={identificationNotes.flesh} />
          <FeatureRow label="Spores" value={identificationNotes.sporeprint} />
        </div>
      </div>

      {/* Lookalikes */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-4 h-4 text-red-500" />
          <h3 className="text-sm font-bold text-red-700">Dangerous Lookalikes</h3>
        </div>
        <div className="space-y-3">
          {identificationNotes.lookalikes.map((look) => (
            <div
              key={look.name}
              className={`rounded-xl border p-4 ${dangerColors[look.danger]}`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="text-sm font-bold leading-tight">{look.name}</h4>
                <span className={`shrink-0 text-xs font-bold px-2 py-0.5 rounded-full ${dangerBadge[look.danger]}`}>
                  {look.danger}
                </span>
              </div>
              <p className="text-sm leading-relaxed">{look.distinction}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Golden rule */}
      <div className="mt-4 p-4 bg-stone-900 rounded-xl text-center">
        <p className="text-sm font-bold text-white">
          "When in doubt, throw it out."
        </p>
        <p className="text-xs text-stone-400 mt-1">
          No meal is worth a medical emergency. Consult an expert mycologist for identification confirmation.
        </p>
      </div>
    </section>
  );
}
