
import React, { useState, useEffect, useMemo } from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleGenAI, Type } from "@google/genai";

// --- TYPES ---
type Genre = 'Pop' | 'Rock' | 'Hip-hop' | 'R&B' | 'Ballad' | 'Trot' | 'K-Pop' | 'EDM' | 'Folk';
type Mood = 'Happy' | 'Melancholy' | 'Aggressive' | 'Romantic' | 'Energetic' | 'Dreamy' | 'Dark';
type Language = 'Korean' | 'English' | 'Japanese' | 'English + Korean' | 'English + Korean + Japanese' | 'Japanese + English' | 'Korean + Japanese';

interface LyricRequest {
  genre: Genre;
  mood: Mood;
  topic: string;
  language: Language;
  artistStyle?: string;
}

interface LyricPart {
  type: 'Verse 1' | 'Verse 2' | 'Chorus' | 'Bridge' | 'Intro' | 'Outro' | 'Pre-Chorus';
  content: string;
  chords: string;
}

interface LyricResponse {
  title: string;
  parts: LyricPart[];
  explanation?: string;
  musicalAdvice: {
    melodyDescription: string;
    instrumentalStyle: string;
    referenceTracks: string[];
  };
}

// --- CONSTANTS ---
const GENRES: Genre[] = ['Pop', 'Rock', 'Hip-hop', 'R&B', 'Ballad', 'Trot', 'K-Pop', 'EDM', 'Folk'];
const MOODS: Mood[] = ['Happy', 'Melancholy', 'Aggressive', 'Romantic', 'Energetic', 'Dreamy', 'Dark'];
const LANGUAGES: Language[] = ['Korean', 'English', 'Japanese', 'English + Korean', 'English + Korean + Japanese', 'Japanese + English', 'Korean + Japanese'];

const ARTIST_EXAMPLES: Record<Genre, string[]> = {
  'K-Pop': ['NewJeans', 'IVE', 'IU', 'BTS', 'Stray Kids', 'TWS', 'LE SSERAFIM'],
  'Pop': ['Justin Bieber', 'Taylor Swift', 'Bruno Mars', 'Ariana Grande', 'Billie Eilish', 'Dua Lipa'],
  'Rock': ['Queen', 'Imagine Dragons', 'Coldplay', 'Oasis', 'Nirvana', 'The 1975'],
  'Hip-hop': ['Drake', 'Kendrick Lamar', 'Zico', 'Changmo', 'Travis Scott', 'Jay Park'],
  'R&B': ['SZA', 'The Weeknd', 'H.E.R.', 'Dean', 'Crush', 'Frank Ocean'],
  'Ballad': ['Sung Si-kyung', 'Park Hyo-shin', 'IU', 'Baek Ji-young', 'Gummy'],
  'Trot': ['Lim Young-woong', 'Young Tak', 'Lee Chan-won', 'Song Ga-in', 'Jang Yoon-jeong'],
  'EDM': ['Zedd', 'Avicii', 'Calvin Harris', 'Alan Walker', 'Marshmello'],
  'Folk': ['Bob Dylan', 'AKMU', 'Lucid Fall', '10cm', 'Kim Kwang-seok']
};

const IDOL_EXAMPLES = {
  ko: [
    "예: 비 보다는 눈이 좋아, 근데 눈 보다 너가 더 좋아",
    "예: 교실 창가 너머로 너만 보여, 널 위해 쓴 짧은 노래",
    "예: 아이스 아메리카노보다 더 시원한 너의 웃음소리",
    "예: 방과 후 텅 빈 운동장, 우리 둘만의 비밀 약속",
    "예: 처음 만난 그 골목길에서 내 세상은 멈춰버렸어",
    "예: 너의 MBTI가 궁금해, 나와의 케미는 어떨까?"
  ],
  en: [
    "Ex: I like snow more than rain, but I like you even more than snow",
    "Ex: Looking through the classroom window, I only see you",
    "Ex: Your laughter is cooler than an iced Americano",
    "Ex: After school on the empty playground, our secret promise",
    "Ex: My world stopped at that alleyway where we first met",
    "Ex: I'm curious about your MBTI, I wonder if we have chemistry"
  ]
};

const UI_TRANSLATIONS = {
  ko: {
    header_desc: "적고, 무드 맞추고, 뽑으면 END!",
    input_story: "주제 혹은 스토리",
    select_genre: "장르 선택",
    target_mood: "목표 분위기",
    core_lang: "핵심 언어",
    style_ref: "스타일 참고 (선택)",
    generate_btn: "가사 생성하기",
    encoding: "인코딩 중...",
    error_failure: "시스템 오류: 연결이 끊겼습니다.",
    upload_cloud: "가사 복사",
    reboot: "새로운 가사",
    file_encrypted: "파일 암호화 // 새로운 트랙 감지",
    progression: "코드 진행",
    producer_guide: "프로듀서 가이드",
    melody_direction: "멜로디 방향",
    instrumental_style: "인스트루멘탈 스타일",
    ref_artists: "참고 아티스트",
    writer_notes: "작사가 노트",
    copy_success: "시스템: 데이터가 신경망 링크로 복사되었습니다."
  },
  en: {
    header_desc: "Write, set mood, generate, and END!",
    input_story: "INPUT_STORY_DATA",
    select_genre: "SELECT_GENRE",
    target_mood: "TARGET_MOOD",
    core_lang: "CORE_LANGUAGE",
    style_ref: "STYLE_REFERENCE",
    generate_btn: "GENERATE_LYRICS",
    encoding: "ENCODING...",
    error_failure: "SYSTEM_FAILURE: Connection lost.",
    upload_cloud: "COPY_LYRICS",
    reboot: "NEW_LYRICS",
    file_encrypted: "FILE_ENCRYPTED // NEW_TRACK_DETECTED",
    progression: "Progression",
    producer_guide: "PRODUCER_GUIDE",
    melody_direction: "Melody Direction",
    instrumental_style: "Instrumental Style",
    ref_artists: "Reference Artists",
    writer_notes: "WRITER_NOTES",
    copy_success: "SYSTEM: Data copied to neural link."
  }
};

const ICONS = {
  Music: (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
  Sparkles: (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>,
  Copy: (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>,
  Refresh: (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg>,
  Globe: (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
};

// --- SERVICE ---
const generateLyrics = async (params: LyricRequest, uiLanguage: 'ko' | 'en'): Promise<LyricResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const languageInstruction = params.language === 'English + Korean' ? 'Blend English and Korean naturally.' : `Use ${params.language} primarily.`;
  const outputLanguage = uiLanguage === 'ko' ? 'Korean' : 'English';

  const systemInstruction = `You are a world-class producer and songwriter. Write high-quality lyrics with professional musical direction.
  
  CRITICAL STRUCTURE: You MUST follow this specific song structure:
  1. Intro
  2. Verse 1
  3. Pre-Chorus
  4. Chorus
  5. Verse 2 (Continue the story from Verse 1)
  6. Bridge
  7. Outro
  
  CRITICAL: title, explanation, melodyDescription, instrumentalStyle MUST be in ${outputLanguage}. 
  Language Policy for content: ${languageInstruction}.
  Genre: ${params.genre}, Mood: ${params.mood}, Artist Style: ${params.artistStyle || 'Modern high-end'}.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Topic: "${params.topic}". Generate full lyrics according to the structure: Intro, Verse 1, Pre-Chorus, Chorus, Verse 2, Bridge, Outro. Return as a JSON structure.`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          parts: { 
            type: Type.ARRAY, 
            items: { 
              type: Type.OBJECT, 
              properties: { 
                type: { type: Type.STRING, description: "One of: Intro, Verse 1, Pre-Chorus, Chorus, Verse 2, Bridge, Outro" }, 
                content: { type: Type.STRING }, 
                chords: { type: Type.STRING } 
              }, 
              required: ["type", "content", "chords"] 
            } 
          },
          musicalAdvice: { type: Type.OBJECT, properties: { melodyDescription: { type: Type.STRING }, instrumentalStyle: { type: Type.STRING }, referenceTracks: { type: Type.ARRAY, items: { type: Type.STRING } } }, required: ["melodyDescription", "instrumentalStyle", "referenceTracks"] },
          explanation: { type: Type.STRING }
        },
        required: ["title", "parts", "musicalAdvice"]
      }
    }
  });
  return JSON.parse(response.text.trim());
};

// --- COMPONENTS ---
const LyricResult: React.FC<{ data: LyricResponse; onReset: () => void; lang: 'ko' | 'en' }> = ({ data, onReset, lang }) => {
  const t = UI_TRANSLATIONS[lang];
  const copyToClipboard = () => {
    const text = `${data.title}\n\n` + data.parts.map(p => `[${p.type}] (${t.progression}: ${p.chords})\n${p.content}`).join('\n\n');
    navigator.clipboard.writeText(text);
    alert(t.copy_success);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-12 pb-24 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
        <div className="space-y-4">
          <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[10px] font-bold cyber-font rounded border border-cyan-500/20">{t.file_encrypted}</span>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight">{data.title}</h2>
        </div>
        <div className="flex gap-3">
          <button onClick={copyToClipboard} className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-xs font-bold cyber-font text-white">
            <ICONS.Copy className="w-4 h-4 text-cyan-400" /> {t.upload_cloud}
          </button>
          <button onClick={onReset} className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-xs font-bold cyber-font text-pink-500">
            <ICONS.Refresh className="w-4 h-4" /> {t.reboot}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12">
          {data.parts.map((part, idx) => (
            <section key={idx} className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="cyber-font text-xs font-black text-cyan-400 opacity-60">{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}</span>
                <span className="h-[1px] flex-1 bg-white/5"></span>
                <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                  <span className="cyber-font text-[10px] font-black text-white/50">{part.type}</span>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-cyan-500/40 tracking-widest uppercase">{t.progression}</span>
                  <span className="text-xs font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded">{part.chords}</span>
                </div>
                <div className="text-2xl md:text-3xl text-gray-100 leading-[1.6] lyrics-font whitespace-pre-line">{part.content}</div>
              </div>
            </section>
          ))}
        </div>
        <aside className="lg:col-span-4 space-y-8">
          <div className="sticky top-28 space-y-8">
            <div className="p-8 bg-white/[0.02] border border-white/5 rounded-3xl space-y-8">
              <div className="flex items-center gap-2 border-b border-white/5 pb-4">
                <ICONS.Music className="w-5 h-5 text-pink-500" />
                <h3 className="cyber-font text-sm font-black text-white/80">{t.producer_guide}</h3>
              </div>
              <div className="space-y-8">
                <div><label className="text-[10px] text-cyan-400 font-black uppercase tracking-[0.2em] block mb-2">{t.melody_direction}</label><p className="text-sm text-gray-400 leading-relaxed">{data.musicalAdvice.melodyDescription}</p></div>
                <div><label className="text-[10px] text-cyan-400 font-black uppercase tracking-[0.2em] block mb-2">{t.instrumental_style}</label><p className="text-sm text-gray-400 leading-relaxed">{data.musicalAdvice.instrumentalStyle}</p></div>
                <div><label className="text-[10px] text-cyan-400 font-black uppercase tracking-[0.2em] block mb-2">{t.ref_artists}</label><div className="flex flex-wrap gap-2">{data.musicalAdvice.referenceTracks.map((ref, i) => <span key={i} className="text-[10px] bg-white/5 text-white/70 px-3 py-1.5 border border-white/10 rounded-lg">{ref}</span>)}</div></div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [uiLanguage, setUiLanguage] = useState<'ko' | 'en'>('ko');
  const [formData, setFormData] = useState<LyricRequest>({ genre: 'K-Pop', mood: 'Romantic', topic: '', language: 'English + Korean', artistStyle: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LyricResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [topicIdx, setTopicIdx] = useState(0);

  const t = UI_TRANSLATIONS[uiLanguage];

  useEffect(() => {
    setTopicIdx(Math.floor(Math.random() * IDOL_EXAMPLES.ko.length));
  }, []);

  const artistPlaceholder = useMemo(() => {
    const list = ARTIST_EXAMPLES[formData.genre];
    return [...list].sort(() => 0.5 - Math.random()).slice(0, 3).join(', ');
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

  return (
    <div className="min-h-screen bg-[#050505] grid-bg relative transition-all duration-700">
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      
      <nav className="relative z-50 flex justify-between items-center px-6 py-4 md:px-12 backdrop-blur-md border-b border-white/5 bg-black/20 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg"><ICONS.Music className="w-6 h-6 text-white" /></div>
          <span className="cyber-font text-lg font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">LYRICS<span className="text-cyan-400">BOT</span></span>
        </div>
        <button onClick={() => setUiLanguage(uiLanguage === 'ko' ? 'en' : 'ko')} className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-bold cyber-font text-white/70">
          <ICONS.Globe className="w-3.5 h-3.5" /> {uiLanguage === 'ko' ? 'KOREAN' : 'ENGLISH'}
        </button>
      </nav>

      <div className="relative z-10 container mx-auto px-4 py-12 md:py-16 max-w-6xl">
        {!result ? (
          <div className="max-w-4xl mx-auto space-y-12">
            <header className="text-center space-y-4">
              <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter leading-none cyber-font">LYRICS<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">BOT</span></h1>
              <p className="text-gray-400 text-lg md:text-xl font-medium">{t.header_desc}</p>
            </header>
            <main className="relative bg-[#0d1117]/80 backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="space-y-4">
                  <div className="flex justify-between items-end"><label className="text-xs font-black text-cyan-400 cyber-font tracking-widest">{t.input_story}</label><span className="text-[10px] text-white/30 font-mono uppercase">ENCODING_READY_2026</span></div>
                  <textarea required placeholder={IDOL_EXAMPLES[uiLanguage][topicIdx]} className="w-full bg-black/40 border border-white/10 rounded-2xl p-6 text-xl text-white focus:ring-2 focus:ring-cyan-500/50 outline-none min-h-[180px] resize-none" value={formData.topic} onChange={e => setFormData({...formData, topic: e.target.value})} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div><label className="text-[10px] text-white/40 cyber-font uppercase mb-2 block">{t.select_genre}</label><select className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white outline-none appearance-none" value={formData.genre} onChange={e => setFormData({...formData, genre: e.target.value as Genre})}>{GENRES.map(g => <option key={g} value={g} className="bg-[#0d1117]">{g}</option>)}</select></div>
                  <div><label className="text-[10px] text-white/40 cyber-font uppercase mb-2 block">{t.target_mood}</label><select className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white outline-none appearance-none" value={formData.mood} onChange={e => setFormData({...formData, mood: e.target.value as Mood})}>{MOODS.map(m => <option key={m} value={m} className="bg-[#0d1117]">{m}</option>)}</select></div>
                  <div><label className="text-[10px] text-white/40 cyber-font uppercase mb-2 block">{t.core_lang}</label><select className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white outline-none appearance-none" value={formData.language} onChange={e => setFormData({...formData, language: e.target.value as Language})}>{LANGUAGES.map(l => <option key={l} value={l} className="bg-[#0d1117]">{l}</option>)}</select></div>
                  <div><label className="text-[10px] text-white/40 cyber-font uppercase mb-2 block">{t.style_ref}</label><input type="text" placeholder={artistPlaceholder} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white focus:border-purple-500 outline-none" value={formData.artistStyle} onChange={e => setFormData({...formData, artistStyle: e.target.value})} /></div>
                </div>
                {error && <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-mono">{error}</div>}
                <button type="submit" disabled={isLoading} className={`w-full py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 ${isLoading ? 'bg-white/5 text-white/30 cursor-not-allowed' : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-xl hover:scale-[1.01]'}`}>
                  {isLoading ? <><div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" /><span className="cyber-font">{t.encoding}</span></> : <><span className="cyber-font tracking-wider">{t.generate_btn}</span><ICONS.Sparkles className="w-5 h-5" /></>}
                </button>
              </form>
            </main>
          </div>
        ) : (
          <LyricResult data={result} lang={uiLanguage} onReset={() => { setResult(null); setFormData(prev => ({ ...prev, topic: '' })); }} />
        )}
      </div>

      <footer className="relative z-10 py-16 px-6 text-center space-y-4">
        <div className="flex justify-center items-center gap-6"><div className="h-[1px] w-12 bg-white/10"></div><span className="cyber-font text-[10px] text-white/30 tracking-[0.4em]">LYRICS BOT x PETRA</span><div className="h-[1px] w-12 bg-white/10"></div></div>
        <div className="space-y-1">
          <p className="text-[9px] text-white/10 font-mono tracking-widest uppercase">2026 QUANTUM_LYRIC_DB // STATUS_ONLINE</p>
          <p className="text-[10px] text-cyan-400/30 cyber-font tracking-[0.2em]">Made by PETRA</p>
        </div>
      </footer>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<React.StrictMode><App /></React.StrictMode>);
