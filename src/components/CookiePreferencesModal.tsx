import { Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface CookiePreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CookiePreferencesModal({ isOpen, onClose }: CookiePreferencesModalProps) {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [preferencesSaved, setPreferencesSaved] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setPreferencesSaved(false);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSave = (nextAnalytics: boolean) => {
    setAnalyticsEnabled(nextAnalytics);
    setPreferencesSaved(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-modal-title"
    >
      <div className="w-full max-w-lg bg-white border border-neutral-300">
        <div className="px-6 py-5 border-b border-neutral-200 flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-neutral-500">Allegato 3 · Art. 122 Cod. Privacy</p>
            <h2 id="cookie-modal-title" className="font-editorial text-2xl font-medium text-[#09090B]">
              Preferenze cookie e privacy
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi preferenze cookie"
            className="w-9 h-9 inline-flex items-center justify-center border border-neutral-200 text-[#09090B] hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm text-neutral-600 leading-relaxed">
            In conformità alle Linee guida del Garante Privacy, nessun cookie analitico o di
            profilazione viene attivato senza il tuo consenso esplicito. Puoi modificare le tue
            scelte in qualsiasi momento.
          </p>

          <div className="border border-neutral-200 divide-y divide-neutral-200">
            <div className="p-4 flex items-start justify-between gap-4 bg-[#F6F6F4]">
              <div>
                <p className="text-sm font-medium text-[#09090B]">Cookie tecnici necessari</p>
                <p className="text-xs text-neutral-600 mt-1">
                  Indispensabili per sicurezza della sessione e funzionamento dei moduli richiesti.
                </p>
              </div>
              <span className="font-mono text-xs text-[#09090B] shrink-0">Sempre attivi</span>
            </div>

            <label className="p-4 flex items-start justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-[#09090B]">
                  Cookie analitici e di misurazione
                </p>
                <p className="text-xs text-neutral-600 mt-1">
                  Statistiche aggregate sul funzionamento delle pagine e miglioramento dei servizi.
                </p>
              </div>
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => {
                  setAnalyticsEnabled(e.target.checked);
                  setPreferencesSaved(false);
                }}
                aria-label="Abilita cookie analitici"
                className="mt-1 w-4 h-4 accent-[#09090B] shrink-0"
              />
            </label>
          </div>

          {preferencesSaved && (
            <div
              className="flex items-center gap-2 text-xs font-medium text-[#09090B] bg-[#F6F6F4] border border-neutral-200 px-3.5 py-2.5"
              role="status"
            >
              <Check className="w-4 h-4 shrink-0" />
              <span>
                Preferenze salvate:{' '}
                {analyticsEnabled
                  ? 'cookie tecnici + analitici attivi.'
                  : 'solo cookie tecnici necessari.'}
              </span>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => handleSave(false)}
              className="px-4 py-2.5 text-xs font-medium border border-neutral-300 text-[#09090B] hover:border-[#09090B] transition-colors cursor-pointer"
            >
              Solo necessari
            </button>
            <button
              type="button"
              onClick={() => handleSave(analyticsEnabled)}
              className="px-4 py-2.5 text-xs font-medium bg-[#09090B] text-white hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              Salva preferenze
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
