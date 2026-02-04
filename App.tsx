
import React, { useState, useEffect } from 'react';
import { LyricRequest, LyricResponse, Genre, Mood, Language } from './types';
import { GENRES, MOODS, LANGUAGES, ICONS, UI_TRANSLATIONS, IDOL_EXAMPLES, ARTIST_EXAMPLES } from './constants';
import { generateLyrics } from './services/geminiService';
import { LyricResult } from './components/LyricResult';

const App: React.FC = () => {
  const [uiLanguage, setUiLanguage] = useState<'ko' | 'en'>('ko');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [artistPlaceholder, setArtistPlaceholder] = useState('');
  const [formData, setFormData] = useState<LyricRequest>({
    genre: 'K-Pop',
    mood: 'Romantic',
    topic: '',
    language: 'English + Korean',
    artistStyle: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LyricResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const t = UI_TRANSLATIONS[uiLanguage];

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * IDOL_EXAMPLES.ko.length);
    setPlaceholderIndex(randomIndex);
  }, []);

  // Update artist placeholder whenever genre changes
  useEffect(() => {
    const genreArtists = ARTIST_EXAMPLES[formData.genre];
    const randomArtists = [...genreArtists].sort(() => 0.5 - Math.random()).slice(0, 3);
    setArtistPlaceholder(randomArtists.join(', '));
  }, [formData.genre]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.topic.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const data = await generateLyrics(formData, uiLanguage);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.error_failure);
    } finally {
      setIsLoading(false);
    }
  };

  const updateForm = <K extends keyof LyricRequest>(key: K, value: LyricRequest[K]) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const toggleUiLanguage = () => {
    setUiLanguage(prev => prev === 'ko' ? 'en' : 'ko');
  };

  return (
    <div className="min-h-screen bg-[#050505] grid-bg relative transition-all duration-700 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Background Decorative Elements */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      
      {/* Header / Nav */}
      <nav className="relative z-50 flex justify-between items-center px-6 py-4 md:px-12 backdrop-blur-md border-b border-white/5 bg-black/20 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.4)]">
            <ICONS.Music className="w-6 h-6 text-white" />
          </div>
          <span className="cyber-font text-lg font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
            LYRICS<span className="text-cyan-400">BOT</span>
          </span>
        </div>
        <button 
          onClick={toggleUiLanguage}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all text-xs font-bold cyber-font text-white/70"
        >
          <ICONS.Globe className="w-3.5 h-3.5" />
          {uiLanguage === 'ko' ? 'KOREAN' : 'ENGLISH'}
        </button>
      </nav>

      <div className="relative z-10 container mx-auto px-4 py-12 md:py-16 max-w-6xl">
        {!result ? (
          <div className="max-w-4xl mx-auto space-y-12">
            <header className="text-center space-y-4">
              <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter leading-none cyber-font">
                LYRICS<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">BOT</span>
              </h1>
              <p className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mx-auto">
                {t.header_desc}
              </p>
            </header>

            <div className="relative group">
              {/* Card Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              
              <main className="relative bg-[#0d1117]/80 backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl">
                <form onSubmit={handleSubmit} className="space-y-12">
                  {/* Big Input Area */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <label className="text-xs font-black text-cyan-400 cyber-font tracking-widest flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_5px_cyan]"></span>
                        {t.input_story}
                      </label>
                      <span className="text-[10px] text-white/30 font-mono">ENCODING_READY_2026</span>
                    </div>
                    <textarea
                      required
                      placeholder={IDOL_EXAMPLES[uiLanguage][placeholderIndex]}
                      className="w-full bg-black/40 border border-white/10 rounded-2xl p-6 text-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all min-h-[180px] font-medium resize-none shadow-inner"
                      value={formData.topic}
                      onChange={e => updateForm('topic', e.target.value)}
                    />
                  </div>

                  {/* Grid Options */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/40 cyber-font uppercase tracking-wider">{t.select_genre}</label>
                      <div className="relative">
                        <select
                          className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-cyan-500 appearance-none transition-colors cursor-pointer"
                          value={formData.genre}
                          onChange={e => updateForm('genre', e.target.value as Genre)}
                        >
                          {GENRES.map(g => <option key={g} value={g} className="bg-[#0d1117] text-white">{g}</option>)}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-40 text-white">
                           <svg width="10" height="6" fill="none"><path d="m1 1 4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/40 cyber-font uppercase tracking-wider">{t.target_mood}</label>
                      <div className="relative">
                        <select
                          className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-pink-500 appearance-none transition-colors cursor-pointer"
                          value={formData.mood}
                          onChange={e => updateForm('mood', e.target.value as Mood)}
                        >
                          {MOODS.map(m => <option key={m} value={m} className="bg-[#0d1117] text-white">{m}</option>)}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-40 text-white">
                           <svg width="10" height="6" fill="none"><path d="m1 1 4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/40 cyber-font uppercase tracking-wider">{t.core_lang}</label>
                      <div className="relative">
                        <select
                          className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-cyan-500 appearance-none transition-colors cursor-pointer"
                          value={formData.language}
                          onChange={e => updateForm('language', e.target.value as Language)}
                        >
                          {LANGUAGES.map(l => <option key={l} value={l} className="bg-[#0d1117] text-white">{l}</option>)}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-40 text-white">
                           <svg width="10" height="6" fill="none"><path d="m1 1 4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/40 cyber-font uppercase tracking-wider">{t.style_ref}</label>
                      <input
                        type="text"
                        placeholder={artistPlaceholder}
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                        value={formData.artistStyle}
                        onChange={e => updateForm('artistStyle', e.target.value)}
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-mono">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 relative overflow-hidden shadow-xl ${
                      isLoading 
                        ? 'bg-white/5 text-white/30 cursor-not-allowed border border-white/5' 
                        : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] hover:scale-[1.01] active:scale-[0.98]'
                    }`}
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        <span className="cyber-font">{t.encoding}</span>
                      </>
                    ) : (
                      <>
                        <span className="cyber-font tracking-wider">{t.generate_btn}</span>
                        <ICONS.Sparkles className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              </main>
            </div>
          </div>
        ) : (
          <main className="animate-in fade-in zoom-in-95 duration-500">
            <LyricResult 
              data={result} 
              lang={uiLanguage}
              onReset={() => {
                setResult(null);
                setFormData(prev => ({ ...prev, topic: '' }));
                setPlaceholderIndex(Math.floor(Math.random() * IDOL_EXAMPLES.ko.length));
              }} 
            />
          </main>
        )}
      </div>

      <footer className="relative z-10 py-16 px-6 text-center space-y-4">
        <div className="flex justify-center items-center gap-6">
          <div className="h-[1px] w-12 bg-white/10"></div>
          <span className="cyber-font text-[10px] text-white/30 tracking-[0.4em]">LYRICS BOT x PETRA</span>
          <div className="h-[1px] w-12 bg-white/10"></div>
        </div>
        <div className="space-y-1">
          <p className="text-[9px] text-white/10 font-mono tracking-widest uppercase">2026 QUANTUM_LYRIC_DB // STATUS_ONLINE</p>
          <p className="text-[10px] text-cyan-400/30 cyber-font tracking-[0.2em]">Made by PETRA</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
