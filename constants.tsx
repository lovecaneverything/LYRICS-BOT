
import React from 'react';
import { Genre } from './types';

export const GENRES = ['Pop', 'Rock', 'Hip-hop', 'R&B', 'Ballad', 'Trot', 'K-Pop', 'EDM', 'Folk'] as const;
export const MOODS = ['Happy', 'Melancholy', 'Aggressive', 'Romantic', 'Energetic', 'Dreamy', 'Dark'] as const;
export const LANGUAGES = [
  'Korean',
  'English',
  'Japanese',
  'English + Korean',
  'English + Korean + Japanese',
  'Japanese + English',
  'Korean + Japanese'
] as const;

export const ARTIST_EXAMPLES: Record<Genre, string[]> = {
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

export const ICONS = {
  Music: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
  ),
  Sparkles: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
  ),
  Copy: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
  ),
  Refresh: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg>
  ),
  Download: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
  ),
  Globe: (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
  )
};

export const IDOL_EXAMPLES = {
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
} as const;

export const UI_TRANSLATIONS = {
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
} as const;
