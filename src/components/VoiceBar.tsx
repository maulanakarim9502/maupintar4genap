import { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, SkipForward, Volume2, VolumeX, Gauge } from 'lucide-react';
import { LOGO_URL, NAMA_PEMANDU } from '../config';
import { voiceGuide, type VoiceState } from '../lib/voice';

interface VoiceBarProps {
  enabled: boolean;
  speed: 'lambat' | 'normal';
  onToggleEnabled: () => void;
  onToggleSpeed: () => void;
  hidden?: boolean;
}

export function VoiceBar({ enabled, speed, onToggleEnabled, onToggleSpeed, hidden }: VoiceBarProps) {
  const [vs, setVs] = useState<VoiceState>(voiceGuide.getState());

  useEffect(() => {
    return voiceGuide.subscribe(setVs);
  }, []);

  if (hidden || !vs.currentText) return null;

  return (
    <div
      className="no-print border-t-2 border-slate-300 dark:border-slate-700 bg-white/95 dark:bg-[#15202b]/95 backdrop-blur-xs"
      role="region"
      aria-label={`Pemandu suara ${NAMA_PEMANDU}`}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <img
            src={LOGO_URL}
            alt={NAMA_PEMANDU}
            className="h-8 w-8 shrink-0 rounded border border-amber-400 bg-white object-contain p-0.5"
          />
          <p className="text-xs sm:text-sm leading-snug text-slate-800 dark:text-slate-100 line-clamp-2">
            <span className="font-extrabold text-emerald-700 dark:text-emerald-400 mr-1.5">
              {NAMA_PEMANDU}:
            </span>
            <span className={vs.isPlaying && !vs.isPaused ? 'bg-amber-100/80 dark:bg-amber-900/40 px-0.5 rounded' : ''}>
              {vs.currentText}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto">
          <button
            type="button"
            onClick={() => voiceGuide.togglePause()}
            disabled={!enabled}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40"
            title={vs.isPlaying && !vs.isPaused ? 'Jeda suara' : 'Putar suara'}
            aria-label={vs.isPlaying && !vs.isPaused ? 'Jeda suara' : 'Putar suara'}
          >
            {vs.isPlaying && !vs.isPaused ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => voiceGuide.replay()}
            disabled={!enabled}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40"
            title="Ulangi"
            aria-label="Ulangi suara"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          {vs.queueLength > 1 && (
            <button
              type="button"
              onClick={() => voiceGuide.skip()}
              disabled={!enabled}
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40"
              title="Lewati kalimat"
              aria-label="Lewati kalimat"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onToggleSpeed}
            className="inline-flex h-8 items-center gap-1 rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 px-2 text-xs font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
            title="Kecepatan suara"
          >
            <Gauge className="h-3.5 w-3.5" />
            <span>{speed === 'lambat' ? '0.8×' : '1×'}</span>
          </button>
          <button
            type="button"
            onClick={onToggleEnabled}
            className={`inline-flex h-8 items-center gap-1 rounded border px-2 text-xs font-bold whitespace-nowrap ${
              enabled
                ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                : 'border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
            title={enabled ? 'Matikan pemandu suara' : 'Nyalakan pemandu suara'}
          >
            {enabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{enabled ? 'Aktif' : 'Mati'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
