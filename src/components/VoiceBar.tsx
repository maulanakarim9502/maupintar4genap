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

  if (hidden) return null;

  const defaultGreeting = `Halo teman hebat! Aku ${NAMA_PEMANDU}, teman petualangan belajarmu di 12 mata pelajaran lengkap.`;
  const displayText = vs.currentText || defaultGreeting;
  const activeSpeaking = vs.isPlaying && !vs.isPaused;

  return (
    <aside
      className="no-print sticky bottom-0 z-40 border-t-2 border-emerald-600/50 dark:border-emerald-500/40 bg-white/95 dark:bg-[#15202b]/95 backdrop-blur-md shadow-[0_-4px_18px_rgba(0,0,0,0.08)]"
      role="region"
      aria-label={`Pemandu suara ${NAMA_PEMANDU}`}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => (activeSpeaking ? voiceGuide.togglePause() : voiceGuide.replay())}
          disabled={!enabled}
          className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer disabled:cursor-default group"
          title={activeSpeaking ? 'Jeda suara pemandu' : 'Putar suara pemandu'}
        >
          <div className="relative shrink-0">
            <img
              src={LOGO_URL}
              alt={NAMA_PEMANDU}
              className={`h-9 w-9 rounded-full border-2 bg-white object-contain p-0.5 shadow-xs transition-transform ${
                activeSpeaking
                  ? 'border-emerald-500 scale-105'
                  : vs.waitingTap
                  ? 'border-amber-500 animate-pulse'
                  : 'border-amber-400'
              }`}
            />
            {activeSpeaking && (
              <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
              </span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
              <span className="font-extrabold text-xs text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                {NAMA_PEMANDU}
                {activeSpeaking && (
                  <span className="inline-flex items-end gap-0.5 h-2.5 px-0.5" aria-hidden="true">
                    <span className="w-0.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="w-0.5 h-1.5 bg-emerald-600 rounded-full animate-ping" />
                    <span className="w-0.5 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  </span>
                )}
              </span>
              {vs.waitingTap && enabled && (
                <span className="inline-flex items-center gap-1 rounded bg-amber-100 dark:bg-amber-900/60 border border-amber-400 dark:border-amber-700 px-1.5 py-0.2 text-[10px] font-extrabold text-amber-900 dark:text-amber-200 animate-pulse">
                  Ketuk untuk Putar Arahan Suara
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm leading-snug text-slate-800 dark:text-slate-100 line-clamp-2">
              <span className={activeSpeaking ? 'bg-amber-100/90 dark:bg-amber-900/50 px-1 py-0.5 rounded font-medium' : ''}>
                {displayText}
              </span>
            </p>
          </div>
        </button>

        <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto">
          <button
            type="button"
            onClick={() => voiceGuide.togglePause()}
            disabled={!enabled}
            className={`inline-flex h-8 items-center justify-center gap-1 rounded border px-2.5 text-xs font-bold disabled:opacity-40 cursor-pointer ${
              vs.waitingTap && enabled
                ? 'border-emerald-700 bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
            title={activeSpeaking ? 'Jeda suara' : 'Putar suara'}
            aria-label={activeSpeaking ? 'Jeda suara' : 'Putar suara'}
          >
            {activeSpeaking ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {vs.waitingTap && enabled && <span>Putar</span>}
          </button>
          <button
            type="button"
            onClick={() => voiceGuide.replay()}
            disabled={!enabled}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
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
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
              title="Lewati kalimat"
              aria-label="Lewati kalimat"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onToggleSpeed}
            className="inline-flex h-8 items-center gap-1 rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 px-2 text-xs font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer"
            title="Kecepatan suara"
          >
            <Gauge className="h-3.5 w-3.5" />
            <span>{speed === 'lambat' ? '0.8×' : '1×'}</span>
          </button>
          <button
            type="button"
            onClick={onToggleEnabled}
            className={`inline-flex h-8 items-center gap-1 rounded border px-2 text-xs font-bold whitespace-nowrap cursor-pointer ${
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
    </aside>
  );
}
