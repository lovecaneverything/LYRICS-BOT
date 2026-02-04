
import React from 'react';
import { LyricResponse } from '../types';
import { ICONS, UI_TRANSLATIONS } from '../constants';

interface LyricResultProps {
  data: LyricResponse;
  onReset: () => void;
  lang: 'ko' | 'en';
}

export const LyricResult: React.FC<LyricResultProps> = ({ data, onReset, lang }) => {
  const t = UI_TRANSLATIONS[lang];

  const copyToClipboard = () => {
    const text = `${data.title}\n\n` + 
      data.parts.map(p => `[${p.type}] (${t.progression}: ${p.chords})\n${p.content}`).join('\n\n') +
      `\n\n[${t.producer_guide}]\n${t.melody_direction}: ${data.musicalAdvice.melodyDescription}\n${t.instrumental_style}: ${data.musicalAdvice.instrumentalStyle}\n${t.ref_artists}: ${data.musicalAdvice.referenceTracks.join(', ')}`;
    navigator.clipboard.writeText(text);
    alert(t.copy_success);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-12 pb-24">
      {/* Top Controller Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[10px] font-bold cyber-font rounded border border-cyan-500/20">
              {t.file_encrypted}
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight">
            {data.title}
          </h2>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={copyToClipboard}
            className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-xs font-bold cyber-font text-white"
          >
            <ICONS.Copy className="w-4 h-4 text-cyan-400" />
            {t.upload_cloud}
          </button>
          <button 
            onClick={onReset}
            className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-xs font-bold cyber-font text-pink-500"
          >
            <ICONS.Refresh className="w-4 h-4" />
            {t.reboot}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Lyrics Panel */}
        <div className="lg:col-span-8 space-y-12">
          {data.parts.map((part, idx) => (
            <section key={idx} className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
              <div className="flex items-center gap-4">
                <span className="cyber-font text-xs font-black text-cyan-400 opacity-60">
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </span>
                <span className="h-[1px] flex-1 bg-white/5"></span>
                <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                  <span className="cyber-font text-[10px] font-black text-white/50">{part.type}</span>
                </div>
              </div>
              
              <div className="relative group">
                 <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 <div className="space-y-6">
                    <div className="flex items-center gap-3">
                        <span className="text-[10px] font-mono text-cyan-500/40 tracking-widest uppercase">{t.progression}</span>
                        <span className="text-xs font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded">{part.chords}</span>
                    </div>
                    <div className="text-2xl md:text-3xl text-gray-100 leading-[1.6] lyrics-font whitespace-pre-line selection:bg-pink-500/30">
                      {part.content}
                    </div>
                 </div>
              </div>
            </section>
          ))}
        </div>

        {/* Studio Advice Panel */}
        <aside className="lg:col-span-4 space-y-8">
          <div className="sticky top-28 space-y-8">
            <div className="p-8 bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-3xl space-y-8">
              <div className="flex items-center gap-2 border-b border-white/5 pb-4">
                <ICONS.Music className="w-5 h-5 text-pink-500" />
                <h3 className="cyber-font text-sm font-black text-white/80">{t.producer_guide}</h3>
              </div>
              
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] text-cyan-400 font-black uppercase tracking-[0.2em] block">{t.melody_direction}</label>
                  <p className="text-sm text-gray-400 leading-relaxed font-medium">{data.musicalAdvice.melodyDescription}</p>
                </div>
                
                <div className="space-y-3">
                  <label className="text-[10px] text-cyan-400 font-black uppercase tracking-[0.2em] block">{t.instrumental_style}</label>
                  <p className="text-sm text-gray-400 leading-relaxed font-medium">{data.musicalAdvice.instrumentalStyle}</p>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] text-cyan-400 font-black uppercase tracking-[0.2em] block">{t.ref_artists}</label>
                  <div className="flex flex-wrap gap-2">
                    {data.musicalAdvice.referenceTracks.map((ref, i) => (
                      <span key={i} className="text-[10px] bg-white/5 text-white/70 px-3 py-1.5 border border-white/10 rounded-lg hover:border-cyan-500/50 hover:text-cyan-400 transition-colors">
                        {ref}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {data.explanation && (
              <div className="p-8 border border-white/5 bg-white/[0.01] rounded-3xl">
                <h3 className="cyber-font text-white/30 text-[10px] font-black mb-4 uppercase tracking-widest">{t.writer_notes}</h3>
                <p className="text-xs text-gray-500 italic leading-relaxed font-medium">{data.explanation}</p>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
