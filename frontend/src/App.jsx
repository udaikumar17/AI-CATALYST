import React, { useState, useEffect, useRef, useMemo } from 'react';

// SVG Icons
const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
    <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
  </svg>
);

const CommentIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
    <path fillRule="evenodd" d="M4.848 2.771A49.144 49.144 0 0112 2.25c2.43 0 4.817.178 7.152.52 1.237.18 2.098 1.222 2.098 2.47v8.53c0 1.248-.86 2.29-2.098 2.47-1.387.202-2.807.34-4.258.41L10.5 21.75a.75.75 0 01-1.218.585L5.25 18.75H4.848a4.847 4.847 0 01-4.598-3.48v-8.53c0-1.248.86-2.29 2.098-2.47zm0 1.5a3.348 3.348 0 00-1.448.771 3.348 3.348 0 00-.65 2.19v8.53c0 .878.47 1.637 1.17 2.029a.75.75 0 01.38.653v1.896l3.41-2.73a.75.75 0 01.468-.164H12a47.662 47.662 0 006.9-.5c.7-.092 1.17-.85 1.17-1.728V5.27c0-.878-.47-1.637-1.17-2.029a47.625 47.625 0 00-14.052 0z" clipRule="evenodd" />
  </svg>
);

const ShareIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
    <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
  </svg>
);

const SettingsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="22" height="22">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.43l-1.003.828c-.293.241-.438.613-.43.992a7.723 7.723 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.43l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.991l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.28z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" width="28" height="28">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.157-5.12-3.453-6.277-6.277l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
  </svg>
);

const PhoneSlashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" width="30" height="30" style={{ transform: 'rotate(135deg)' }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.157-5.12-3.453-6.277-6.277l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
  </svg>
);

const MicIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="22" height="22">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
  </svg>
);

const MuteMicIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="22" height="22">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12c0 5.253 4.024 9.57 9.176 10.024A10.466 10.466 0 0012 22.084c.32 0 .637-.015.95-.045M22.066 12A10.477 10.477 0 0120.02 15.777m-1.39-1.39A8.975 8.975 0 0018 12V4.5a3 3 0 00-3-3H9a3 3 0 00-3 3v.13m2.68 2.68A2.99 2.99 0 009 8.25v3.75A3 3 0 0012 15c.348 0 .684-.059.997-.168M10.5 19.5h3m-3-11.25V4.5m3 2.25v2.25M3 3l18 18" />
  </svg>
);

const SpeakerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="22" height="22">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
  </svg>
);

const KeypadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="22" height="22">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25A2.25 2.25 0 0113.5 8.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
  </svg>
);

const fillerPool = [
  {
    id: 'sweet_bites_bakery',
    isAd: false,
    username: 'sweet_bites_bakery',
    avatar: '🍰',
    caption: 'Baking our signature double-chocolate molten lava cake today! 🍫✨ The smell is absolutely insane. Who wants a slice? #bakery #chocolate #bakingtime',
    likes: '12.4K',
    comments: '342',
    shares: '1.2K',
    bgStyle: {
      background: 'linear-gradient(rgba(10, 4, 26, 0.4), rgba(4, 1, 8, 0.7)), linear-gradient(135deg, #3e1215 0%, #762329 100%)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '24px',
      textAlign: 'center',
      height: '100%'
    },
    visual: (
      <div className="filler-reel-visual">
        <div className="filler-reel-icon" style={{ animation: 'float 3s ease-in-out infinite' }}>🍫</div>
        <div style={{ fontSize: '1.2rem', color: '#ffb3c1', marginTop: '15px', fontWeight: 600 }}>Sweet Bites Bakery</div>
        <div style={{ fontSize: '0.85rem', color: '#a59cb5', marginTop: '5px' }}>Freshly Baked Daily</div>
      </div>
    )
  },
  {
    id: 'fitness_coach_dan',
    isAd: false,
    username: 'fitness_coach_dan',
    avatar: '💪',
    caption: 'Morning routine for maximum energy! 🌅 Try these 3 simple mobility movements right after waking up. Save this for tomorrow! #fitness #morningroutine #mobility',
    likes: '8.9K',
    comments: '195',
    shares: '850',
    bgStyle: {
      background: 'linear-gradient(rgba(10, 4, 26, 0.4), rgba(4, 1, 8, 0.7)), linear-gradient(135deg, #102a43 0%, #243b53 100%)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '24px',
      textAlign: 'center',
      height: '100%'
    },
    visual: (
      <div className="filler-reel-visual">
        <div className="filler-reel-icon" style={{ animation: 'pulse-glow 2s infinite' }}>⚡</div>
        <div style={{ fontSize: '1.2rem', color: '#9eebfc', marginTop: '15px', fontWeight: 600 }}>Coach Dan Fitness</div>
        <div style={{ fontSize: '0.85rem', color: '#a59cb5', marginTop: '5px' }}>Unlock Your Potential</div>
      </div>
    )
  },
  {
    id: 'wanderlust_sam',
    isAd: false,
    username: 'wanderlust_sam',
    avatar: '📸',
    caption: 'Chasing waterfalls in Bali! 🌴💦 Absolute paradise. Would you stay here? #travel #bali #wanderlust #waterfall',
    likes: '22.1K',
    comments: '581',
    shares: '3.4K',
    bgStyle: {
      background: 'linear-gradient(rgba(10, 4, 26, 0.4), rgba(4, 1, 8, 0.7)), linear-gradient(135deg, #093009 0%, #1b4d3e 100%)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '24px',
      textAlign: 'center',
      height: '100%'
    },
    visual: (
      <div className="filler-reel-visual">
        <div className="filler-reel-icon" style={{ animation: 'float 3.5s ease-in-out infinite' }}>🌴</div>
        <div style={{ fontSize: '1.2rem', color: '#9efcc4', marginTop: '15px', fontWeight: 600 }}>Wanderlust Sam</div>
        <div style={{ fontSize: '0.85rem', color: '#a59cb5', marginTop: '5px' }}>Adventure Awaits</div>
      </div>
    )
  },
  {
    id: 'tech_gadgets_daily',
    isAd: false,
    username: 'tech_gadgets_daily',
    avatar: '📱',
    caption: 'Unboxing the newest folding smartphone! 🤩 Is this the future of mobile design? Tell me in the comments! #tech #unboxing #gadgetlife',
    likes: '15.6K',
    comments: '912',
    shares: '1.8K',
    bgStyle: {
      background: 'linear-gradient(rgba(10, 4, 26, 0.4), rgba(4, 1, 8, 0.7)), linear-gradient(135deg, #2b3a4a 0%, #0f172a 100%)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '24px',
      textAlign: 'center',
      height: '100%'
    },
    visual: (
      <div className="filler-reel-visual">
        <div className="filler-reel-icon" style={{ animation: 'pulse-glow 3s infinite' }}>📱</div>
        <div style={{ fontSize: '1.2rem', color: '#cbd5e1', marginTop: '15px', fontWeight: 600 }}>Tech Gadgets Daily</div>
        <div style={{ fontSize: '0.85rem', color: '#a59cb5', marginTop: '5px' }}>Innovating Every Day</div>
      </div>
    )
  },
  {
    id: 'chef_julia_recipes',
    isAd: false,
    username: 'chef_julia_recipes',
    avatar: '🍳',
    caption: 'Crispy garlic herb roasted potatoes! 🥔🌿 Super simple side dish that pairs with anything. Recipe below! #cooking #recipe #easyfood #potatoes',
    likes: '34.5K',
    comments: '719',
    shares: '12.3K',
    bgStyle: {
      background: 'linear-gradient(rgba(10, 4, 26, 0.4), rgba(4, 1, 8, 0.7)), linear-gradient(135deg, #442a08 0%, #7c5c10 100%)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '24px',
      textAlign: 'center',
      height: '100%'
    },
    visual: (
      <div className="filler-reel-visual">
        <div className="filler-reel-icon" style={{ animation: 'float 2.8s ease-in-out infinite' }}>🍳</div>
        <div style={{ fontSize: '1.2rem', color: '#fde047', marginTop: '15px', fontWeight: 600 }}>Chef Julia Recipes</div>
        <div style={{ fontSize: '0.85rem', color: '#a59cb5', marginTop: '5px' }}>Delicious Made Simple</div>
      </div>
    )
  }
];

const detectLanguage = (text) => {
  if (!text) return 'en-US';
  
  // Devanagari (Hindi) characters
  if (/[\u0900-\u097F]/.test(text)) return 'hi-IN';
  // Chinese characters
  if (/[\u4e00-\u9fa5]/.test(text)) return 'zh-CN';
  // Japanese characters (Hiragana / Katakana)
  if (/[\u3040-\u309F\u30A0-\u30FF]/.test(text)) return 'ja-JP';
  // Cyrillic (Russian) characters
  if (/[\u0400-\u04FF]/.test(text)) return 'ru-RU';
  // Arabic characters
  if (/[\u0600-\u06FF]/.test(text)) return 'ar-SA';
  
  const lower = text.toLowerCase();
  
  // Spanish keywords / diacritics
  if (/\b(hola|sí|si|gracias|buenos|tarde|noche|adios|por|favor|quiero|demo|llamada|precio|costo)\b/.test(lower) || /[áéíóúñ]/.test(lower)) {
    return 'es-ES';
  }
  // French keywords / diacritics
  if (/\b(bonjour|oui|merci|salut|s'il|plaît|prix|coût|veux|démo|téléphone|appel)\b/.test(lower) || /[éèàùçâêîôûëïü]/.test(lower)) {
    return 'fr-FR';
  }
  // German keywords / diacritics
  if (/\b(hallo|ja|nein|danke|bitte|preis|kosten|will|anruf|telefon|termin)\b/.test(lower) || /[äöüß]/.test(lower)) {
    return 'de-DE';
  }
  // Italian keywords / diacritics
  if (/\b(ciao|sì|grazie|prego|chiamata|costo|prezzo|demo|appuntamento)\b/.test(lower) || /[àèìòù]/.test(lower)) {
    return 'it-IT';
  }
  // Portuguese keywords / diacritics
  if (/\b(olá|sim|obrigado|por|favor|preço|custo|chamada|ligação)\b/.test(lower) || /[ãõáéíóúçêô]/.test(lower)) {
    return 'pt-BR';
  }
  
  return 'en-US';
};

export default function App() {
  const [isAdmin] = useState(window.location.pathname === '/admin');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [screen, setScreen] = useState('ad'); // 'ad' | 'dashboard'
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [leads, setLeads] = useState([]);
  
  // Lead info inputs
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('AI Customer Support Agent');
  const [language, setLanguage] = useState('en-US');
  
  // Timer & Call State
  const [activeLead, setActiveLead] = useState(null);
  const [countdown, setCountdown] = useState(15);
  const [isCountdownActive, setIsCountdownActive] = useState(false);
  const [callState, setCallState] = useState('idle'); // 'idle' | 'incoming' | 'active'
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [speakerActive, setSpeakerActive] = useState(true);

  // Settings & Keys
  const [geminiApiKey, setGeminiApiKey] = useState(() => localStorage.getItem('GEMINI_API_KEY') || '');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Voice States
  const [transcript, setTranscript] = useState([]);
  const [aiStatus, setAiStatus] = useState('idle'); // 'idle' | 'speaking' | 'listening' | 'thinking'

  // Audio Context Ref for Synthesized Ringtone
  const audioCtxRef = useRef(null);
  const ringOsc1 = useRef(null);
  const ringOsc2 = useRef(null);
  const ringGain = useRef(null);
  const ringInterval = useRef(null);

  // Speech API Refs
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);
  const activeUtteranceRef = useRef(null);
  const callDurationInterval = useRef(null);

  // Turn-taking and UI Refs
  const accumulatedSpeechRef = useRef('');
  const silenceTimeoutRef = useRef(null);
  const transcriptEndRef = useRef(null);
  const feedContainerRef = useRef(null);

  // Generate infinite scrollable Reels list (100 items for infinite feel)
  const reelsList = useMemo(() => {
    const list = [];
    // 1. Add first 2 filler reels
    list.push({ ...fillerPool[0], uniqueId: 'reel_0' });
    list.push({ ...fillerPool[1], uniqueId: 'reel_1' });
    
    // 2. Add the Ad reel at index 2
    list.push({
      id: 'instacall_ad',
      uniqueId: 'reel_2',
      isAd: true,
      username: 'instacall.ai',
      avatar: '🤖',
      caption: 'Our AI bot phones new sign-ups within seconds to schedule details. Try the simulator live now! 👇',
      likes: '48.2K',
      comments: '1,208',
      shares: '9.4K',
      bgStyle: {
        background: 'linear-gradient(rgba(10, 4, 26, 0.4), rgba(4, 1, 8, 0.7)), url(/ad_bg.png) no-repeat center center / cover',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '24px',
        textAlign: 'center',
        height: '100%'
      },
      visual: (
        <>
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 30px rgba(0, 240, 255, 0.3)',
            marginBottom: '20px',
            fontSize: '3rem'
          }}>
            ⚡
          </div>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '10px', lineHeight: '1.2' }}>
            STOP LOSING <br />
            <span style={{ color: 'var(--color-secondary)' }}>HOT LEADS</span>
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', maxWidth: '240px', lineHeight: '1.5' }}>
            Connect our instant AI Calling agent to your social ads. Qualify leads in 15 seconds!
          </p>
          
          <div style={{
            position: 'relative',
            width: '180px',
            height: '180px',
            margin: '30px 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '50%', border: '1px solid rgba(0, 240, 255, 0.1)' }}></div>
            <div style={{ position: 'absolute', width: '70%', height: '70%', borderRadius: '50%', border: '1px solid rgba(138, 43, 226, 0.15)' }}></div>
            <div style={{ position: 'absolute', width: '40%', height: '40%', borderRadius: '50%', border: '1px solid rgba(255, 0, 127, 0.2)' }}></div>
            <div style={{ fontSize: '1.2rem', animation: 'ring-pulse 2s infinite alternate', color: 'var(--color-secondary)' }}>📞 Connecting...</div>
          </div>
        </>
      )
    });
    
    // 3. Add more filler reels indefinitely (loop through the pool)
    for (let i = 3; i < 100; i++) {
      const fillerIndex = (i - 1) % fillerPool.length;
      list.push({
        ...fillerPool[fillerIndex],
        uniqueId: `reel_${i}`
      });
    }
    
    return list;
  }, []);

  // Load leads initially
  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const res = await fetch('/api/leads');
      if (res.ok) {
        const data = await res.json();
        // Sort newest first
        setLeads(data.reverse());
      }
    } catch (err) {
      console.error('Error fetching leads:', err);
    }
  };

  // Poll active lead status on client side to trigger call
  useEffect(() => {
    let pollInterval = null;
    if (activeLead && callState === 'idle') {
      pollInterval = setInterval(async () => {
        try {
          const res = await fetch(`/api/leads/${activeLead.id}`);
          if (res.ok) {
            const data = await res.json();
            if (data.status === 'Calling') {
              clearInterval(pollInterval);
              setActiveLead(data);
              triggerIncomingCall();
            }
          }
        } catch (err) {
          console.error('Error polling lead status:', err);
        }
      }, 1000);
    }
    return () => {
      if (pollInterval) clearInterval(pollInterval);
    };
  }, [activeLead, callState]);

  // Polling for leads list
  useEffect(() => {
    fetchLeads();
    const pollInterval = setInterval(fetchLeads, 1000);
    return () => {
      if (pollInterval) clearInterval(pollInterval);
    };
  }, []);

  // Handle client-side countdown tick for 'New' leads
  useEffect(() => {
    const activeNewLead = [...leads].reverse().find(l => l.status === 'New');
    
    if (activeNewLead) {
      if (!isCountdownActive) {
        // Initialize local countdown with server value
        setCountdown(activeNewLead.countdown !== undefined ? activeNewLead.countdown : 15);
        setIsCountdownActive(true);
      }
    } else {
      setIsCountdownActive(false);
      setCountdown(15);
    }
  }, [leads, isCountdownActive]);

  // Tick the countdown every second in real time
  useEffect(() => {
    let interval = null;
    if (isCountdownActive && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            // Reached 0: trigger call for the active 'New' lead
            const activeNewLead = [...leads].reverse().find(l => l.status === 'New');
            if (activeNewLead) {
              setActiveLead(activeNewLead);
              triggerIncomingCall();
            }
            setIsCountdownActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isCountdownActive, countdown, leads]);

  // Auto-scroll transcript
  useEffect(() => {
    if (transcriptEndRef.current) {
      transcriptEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [transcript]);

  // Auto-dismiss confirmation and scroll to next reel
  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => {
        setIsSubmitted(false);
        // Scroll to the next reel (the 4th item in the feed, index 3)
        if (feedContainerRef.current && feedContainerRef.current.children[3]) {
          feedContainerRef.current.children[3].scrollIntoView({ behavior: 'smooth' });
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  // Call Duration Timer effect
  useEffect(() => {
    if (callState === 'active') {
      callDurationInterval.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (callDurationInterval.current) {
        clearInterval(callDurationInterval.current);
      }
      setCallDuration(0);
    }
    return () => {
      if (callDurationInterval.current) clearInterval(callDurationInterval.current);
    };
  }, [callState]);

  // Handle Form Submission
  const handleSubmitLead = async (e) => {
    e.preventDefault();
    if (!name || !phone) return;

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, interest, language }),
      });

      if (res.ok) {
        const newLead = await res.json();
        setActiveLead(newLead);
        setIsFormOpen(false);
        setIsSubmitted(true);
        
        // Reset inputs
        setName('');
        setPhone('');
        
        // Refresh Leads List
        fetchLeads();
      }
    } catch (err) {
      console.error('Error saving lead:', err);
    }
  };

  // Update lead status on backend
  const updateLeadStatus = async (leadId, status, duration = undefined) => {
    try {
      await fetch(`/api/leads/${leadId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, duration }),
      });
      fetchLeads();
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  // Synthesize Ringtone using Web Audio API
  const playRingtone = () => {
    stopRingtone();
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;

      audioCtxRef.current = new AudioContext();
      
      // Dual Tones: US Ringback uses 440Hz + 480Hz
      const playTone = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') return;

        ringOsc1.current = audioCtxRef.current.createOscillator();
        ringOsc2.current = audioCtxRef.current.createOscillator();
        ringGain.current = audioCtxRef.current.createGain();

        ringOsc1.current.type = 'sine';
        ringOsc1.current.frequency.value = 440;

        ringOsc2.current.type = 'sine';
        ringOsc2.current.frequency.value = 480;

        ringGain.current.gain.setValueAtTime(0, audioCtxRef.current.currentTime);
        ringGain.current.gain.linearRampToValueAtTime(0.2, audioCtxRef.current.currentTime + 0.1);
        ringGain.current.gain.setValueAtTime(0.2, audioCtxRef.current.currentTime + 1.8);
        ringGain.current.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 2.0);

        ringOsc1.current.connect(ringGain.current);
        ringOsc2.current.connect(ringGain.current);
        ringGain.current.connect(audioCtxRef.current.destination);

        ringOsc1.current.start();
        ringOsc2.current.start();

        // Stop tone after 2 seconds
        setTimeout(() => {
          try {
            if (ringOsc1.current) ringOsc1.current.stop();
            if (ringOsc2.current) ringOsc2.current.stop();
          } catch(e){}
        }, 2000);
      };

      // Play tone immediately and repeat every 4 seconds
      playTone();
      ringInterval.current = setInterval(playTone, 4000);
    } catch (err) {
      console.error('Audio synthesis failed:', err);
    }
  };

  const stopRingtone = () => {
    if (ringInterval.current) {
      clearInterval(ringInterval.current);
      ringInterval.current = null;
    }
    try {
      if (ringOsc1.current) ringOsc1.current.stop();
      if (ringOsc2.current) ringOsc2.current.stop();
    } catch (e) {}
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
  };

  // Trigger Incoming Call
  const triggerIncomingCall = () => {
    if (!activeLead || callState !== 'idle') return;
    setCallState('incoming');
    playRingtone();
  };

  // Accept Call
  const handleAcceptCall = () => {
    stopRingtone();
    setCallState('active');
    setTranscript([]);
    if (activeLead) {
      updateLeadStatus(activeLead.id, 'In Call');
    }
    startAICallFlow();
  };

  // Decline/End Call
  const handleDeclineCall = (isDeclinedByUser = true) => {
    stopRingtone();
    cleanupSpeech();
    
    const wasActive = (callState === 'active');
    const elapsedDuration = callDuration;
    
    setCallState('idle');
    
    if (activeLead) {
      let finalStatus = 'Declined';
      let finalDuration = 0;
      
      if (wasActive) {
        finalDuration = elapsedDuration;
        if (finalDuration < 10) {
          finalStatus = 'Declined';
        } else if (finalDuration >= 10 && finalDuration < 30) {
          finalStatus = 'Partially Completed';
        } else {
          finalStatus = 'Completed';
        }
      }
      
      updateLeadStatus(activeLead.id, finalStatus, finalDuration);
    }
    setCallDuration(0);
  };

  const cleanupSpeech = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }
    if (silenceTimeoutRef.current) {
      clearTimeout(silenceTimeoutRef.current);
      silenceTimeoutRef.current = null;
    }
    accumulatedSpeechRef.current = '';
    setAiStatus('idle');
  };

  // Format active call seconds into MM:SS
  const formatCallTime = (totalSecs) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // --- Voice Engine: SpeechSynthesis and SpeechRecognition ---

  const speakText = (text, onFinishedCallback) => {
    cleanupSpeech();

    if (!synthRef.current) {
      if (onFinishedCallback) onFinishedCallback();
      return;
    }

    setAiStatus('speaking');
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Detect language of text to speak
    const lang = detectLanguage(text);
    utterance.lang = lang;
    
    // Choose voice matching the language
    const voices = synthRef.current.getVoices();
    let selectedVoice = null;
    
    if (lang === 'es-ES') {
      selectedVoice = voices.find(v => v.lang.startsWith('es') && v.name.includes('Google')) ||
                      voices.find(v => v.lang.startsWith('es'));
    } else if (lang === 'hi-IN') {
      selectedVoice = voices.find(v => v.lang.startsWith('hi') && v.name.includes('Google')) ||
                      voices.find(v => v.lang.startsWith('hi'));
    } else if (lang === 'fr-FR') {
      selectedVoice = voices.find(v => v.lang.startsWith('fr') && v.name.includes('Google')) ||
                      voices.find(v => v.lang.startsWith('fr'));
    } else if (lang === 'de-DE') {
      selectedVoice = voices.find(v => v.lang.startsWith('de') && v.name.includes('Google')) ||
                      voices.find(v => v.lang.startsWith('de'));
    } else if (lang === 'ja-JP') {
      selectedVoice = voices.find(v => v.lang.startsWith('ja') && v.name.includes('Google')) ||
                      voices.find(v => v.lang.startsWith('ja'));
    } else if (lang === 'zh-CN') {
      selectedVoice = voices.find(v => v.lang.startsWith('zh') && v.name.includes('Google')) ||
                      voices.find(v => v.lang.startsWith('zh'));
    } else if (lang === 'ru-RU') {
      selectedVoice = voices.find(v => v.lang.startsWith('ru') && v.name.includes('Google')) ||
                      voices.find(v => v.lang.startsWith('ru'));
    } else if (lang === 'ar-SA') {
      selectedVoice = voices.find(v => v.lang.startsWith('ar') && v.name.includes('Google')) ||
                      voices.find(v => v.lang.startsWith('ar'));
    } else if (lang === 'it-IT') {
      selectedVoice = voices.find(v => v.lang.startsWith('it') && v.name.includes('Google')) ||
                      voices.find(v => v.lang.startsWith('it'));
    } else if (lang === 'pt-BR') {
      selectedVoice = voices.find(v => v.lang.startsWith('pt') && v.name.includes('Google')) ||
                      voices.find(v => v.lang.startsWith('pt'));
    }
    
    // Fallback to English or first voice
    if (!selectedVoice) {
      selectedVoice = voices.find(v => v.lang === 'en-US' && v.name.includes('Google')) || 
                      voices.find(v => v.lang.startsWith('en') && v.name.includes('Natural')) ||
                      voices.find(v => v.lang.startsWith('en')) || 
                      voices[0];
    }
    
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onend = () => {
      setAiStatus('idle');
      if (onFinishedCallback) onFinishedCallback();
    };

    utterance.onerror = (e) => {
      console.error('Speech synthesis error:', e);
      setAiStatus('idle');
      if (onFinishedCallback) onFinishedCallback();
    };

    activeUtteranceRef.current = utterance;
    synthRef.current.speak(utterance);
  };

  const listenToUser = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Web Speech recognition is not supported in this browser. Please use Google Chrome.");
      return;
    }

    // Don't listen if muted
    if (isMuted) {
      setAiStatus('idle');
      return;
    }

    setAiStatus('listening');
    
    // Clear state for new turn
    accumulatedSpeechRef.current = '';
    if (silenceTimeoutRef.current) {
      clearTimeout(silenceTimeoutRef.current);
      silenceTimeoutRef.current = null;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    
    // Set speech recognition language matching the last AI utterance language!
    const lastAiMsg = [...transcript].reverse().find(msg => msg.role === 'ai');
    const lang = lastAiMsg ? detectLanguage(lastAiMsg.text) : (activeLead?.language || 'en-US');
    recognition.lang = lang;

    recognition.onresult = (event) => {
      // Clear silence timer on speech activity
      if (silenceTimeoutRef.current) {
        clearTimeout(silenceTimeoutRef.current);
        silenceTimeoutRef.current = null;
      }

      let newFinalText = '';
      let hasInterimText = false;

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const result = event.results[i];
        if (result.isFinal) {
          newFinalText += result[0].transcript;
        } else {
          hasInterimText = true;
        }
      }

      // Indicate speaking/listening status
      if (newFinalText || hasInterimText) {
        setAiStatus('listening');
      }

      if (newFinalText) {
        accumulatedSpeechRef.current += (accumulatedSpeechRef.current ? ' ' : '') + newFinalText.trim();
      }

      // Trigger silence timeout if final text is available
      if (accumulatedSpeechRef.current.trim()) {
        silenceTimeoutRef.current = setTimeout(() => {
          const speechToSend = accumulatedSpeechRef.current.trim();
          accumulatedSpeechRef.current = '';

          try {
            recognition.stop();
          } catch (e) {}

          // Add user reply to transcript
          setTranscript(prev => [...prev, { role: 'user', text: speechToSend }]);
          
          // Process with AI backend
          processUserReply(speechToSend);
        }, 1800); // 1.8 second silence timeout
      }
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'no-speech') {
        // Retry listening if silent and no text accumulated yet
        if (!accumulatedSpeechRef.current.trim()) {
          if (silenceTimeoutRef.current) {
            clearTimeout(silenceTimeoutRef.current);
          }
          silenceTimeoutRef.current = setTimeout(listenToUser, 1000);
        }
      } else {
        setAiStatus('idle');
      }
    };

    recognition.onend = () => {
      // recognition ended
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  // Begin Call Script
  const startAICallFlow = () => {
    if (!activeLead) return;
    
    const company = "InstaCall AI";
    const lang = activeLead.language || 'en-US';
    let initialGreeting = '';
    
    if (lang === 'es-ES') {
      initialGreeting = `¡Hola ${activeLead.name}! Soy el asistente virtual de ${company}. He visto que has completado nuestro formulario mostrando interés en ${activeLead.interest}. Quería preguntarte — ¿estás buscando implementar esta solución en las próximas semanas, o solo estás investigando?`;
    } else if (lang === 'hi-IN') {
      initialGreeting = `नमस्ते ${activeLead.name}! मैं ${company} से बात कर रही हूँ। मैंने देखा कि आपने ${activeLead.interest} के लिए हमारे विज्ञापन पर रुचि दिखाई है। मैं जानना चाहती थी कि क्या आप इसे अगले कुछ हफ़्तों में शुरू करने की सोच रहे हैं, या अभी केवल जानकारी ले रहे हैं?`;
    } else if (lang === 'fr-FR') {
      initialGreeting = `Bonjour ${activeLead.name} ! Je suis l'assistant IA de ${company}. J'ai vu que vous aviez manifesté votre intérêt pour ${activeLead.interest}. Je voulais vous demander — cherchez-vous à intégrer cette solution dans les prochaines semaines, ou est-ce seulement par curiosité ?`;
    } else if (lang === 'de-DE') {
      initialGreeting = `Hallo ${activeLead.name}! Ich bin der KI-Assistent von ${company}. Ich habe gesehen, dass Sie sich für ${activeLead.interest} interessieren. Ich wollte fragen: Möchten Sie diese Lösung in den nächsten Wochen einführen oder recherchieren Sie nur?`;
    } else {
      initialGreeting = `Hi ${activeLead.name}! This is the AI assistant from ${company}. I saw you just filled out our ad showing interest in ${activeLead.interest}. Wanted to ask — are you looking to integrate this solution in the next couple of weeks, or just researching?`;
    }

    // Append greeting to transcript
    setTranscript([{ role: 'ai', text: initialGreeting }]);
    
    // Speak and then start listening
    setTimeout(() => {
      speakText(initialGreeting, () => {
        listenToUser();
      });
    }, 1000);
  };

  // Handle Response from LLM
  const processUserReply = async (userMessage) => {
    if (!activeLead) return;
    setAiStatus('thinking');

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          leadName: activeLead.name,
          interest: activeLead.interest,
          history: transcript,
          userApiKey: geminiApiKey
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const aiResponse = data.text;

        // Append to transcript
        setTranscript(prev => [...prev, { role: 'ai', text: aiResponse }]);

        // Speak back to user
        speakText(aiResponse, () => {
          // If the reply sounds like a goodbye or hang-up, close the call.
          const lowerResponse = aiResponse.toLowerCase();
          if (lowerResponse.includes('have a wonderful day') || lowerResponse.includes('goodbye') || lowerResponse.includes('thanks for your time')) {
            setTimeout(() => handleDeclineCall(false), 2000);
          } else {
            // Keep listening
            listenToUser();
          }
        });
      } else {
        throw new Error('Chat API returned error status');
      }
    } catch (err) {
      console.error('Error generating AI chat reply:', err);
      // Fallback greeting if backend completely fails
      const fallbackMsg = "Sorry, I had a slight connection blip. Are you still interested in our services?";
      setTranscript(prev => [...prev, { role: 'ai', text: fallbackMsg }]);
      speakText(fallbackMsg, () => {
        listenToUser();
      });
    }
  };

  // Save Settings API Key
  const handleSaveApiKey = (e) => {
    e.preventDefault();
    localStorage.setItem('GEMINI_API_KEY', geminiApiKey);
    setIsSettingsOpen(false);
  };

  return (
    <div className="app-layout-container">
      {/* COLUMN 1: MOBILE DEVICE SIMULATOR */}
      <div className="device-container">
        <div className="device-notch"></div>

        {/* User Reels feed screen */}
        {callState === 'idle' && (
          <div className="screen reel-screen">
            {/* Scrollable Reels snap container */}
            <div className="reels-feed-container" ref={feedContainerRef}>
              {reelsList.map((reel, index) => (
                <div className="reel-item" key={reel.uniqueId} id={reel.uniqueId}>
                  <div className="reel-overlay-top">
                    <span>Reels</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" width="22" height="22">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                    </svg>
                  </div>

                  <div className="reel-video-placeholder" style={reel.bgStyle}>
                    {reel.visual}
                  </div>

                  <div className="reel-overlay-right">
                    <button className="reel-action-btn" onClick={() => alert("Liked! Demo interaction.")}>
                      <HeartIcon />
                      <span>{reel.likes}</span>
                    </button>
                    <button className="reel-action-btn" onClick={() => alert("Comments! Demo interaction.")}>
                      <CommentIcon />
                      <span>{reel.comments}</span>
                    </button>
                    <button className="reel-action-btn" onClick={() => alert("Shared! Demo interaction.")}>
                      <ShareIcon />
                      <span>{reel.shares}</span>
                    </button>
                  </div>

                  <div className="reel-overlay-bottom">
                    <div className="reel-profile">
                      <div className="reel-avatar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem' }}>{reel.avatar}</div>
                      <div>
                        <div className="reel-username">{reel.username}</div>
                        {reel.isAd && <div className="reel-sponsor">Sponsored</div>}
                      </div>
                    </div>
                    <p className="reel-caption">{reel.caption}</p>
                    {reel.isAd && (
                      <div className="reel-cta-container">
                        <button className="reel-cta-btn" onClick={() => setIsFormOpen(true)}>Apply Now</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Form sheet overlay */}
            {isFormOpen && (
              <div className="form-overlay">
                <div className="form-sheet">
                  <div className="form-header">
                    <h2>Claim Instant Call Demo</h2>
                    <button className="form-close-btn" onClick={() => setIsFormOpen(false)}>×</button>
                  </div>
                  <form onSubmit={handleSubmitLead}>
                    <div className="form-group">
                      <label>Full Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Enter lead name" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input 
                        type="tel" 
                        required 
                        placeholder="e.g. +1 555 123 4567" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label>Product Interest</label>
                      <select value={interest} onChange={(e) => setInterest(e.target.value)}>
                        <option value="SaaS CRM Integration">SaaS CRM Integration</option>
                        <option value="AI Customer Support Agent">AI Customer Support Agent</option>
                        <option value="E-Commerce Voice Bot">E-Commerce Voice Bot</option>
                        <option value="Real Estate Lead Qualifier">Real Estate Lead Qualifier</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Preferred Language</label>
                      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                        <option value="en-US">English</option>
                        <option value="es-ES">Español (Spanish)</option>
                        <option value="hi-IN">हिन्दी (Hindi)</option>
                        <option value="fr-FR">Français (French)</option>
                        <option value="de-DE">Deutsch (German)</option>
                      </select>
                    </div>
                    <button type="submit" className="form-submit-btn">Submit & Simulate Call</button>
                  </form>
                </div>
              </div>
            )}

            {/* Submission Success Confirmation Sheet overlay */}
            {isSubmitted && (
              <div className="form-overlay" style={{ alignItems: 'center' }}>
                <div className="form-sheet" style={{ textAlign: 'center', borderRadius: '28px' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '15px' }}>✅</div>
                  <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '10px', color: 'white' }}>
                    Submission Successful!
                  </h2>
                  <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', marginBottom: '25px' }}>
                    Thanks! We'll reach out shortly.
                  </p>
                  <button 
                    className="form-submit-btn" 
                    onClick={() => setIsSubmitted(false)}
                  >
                    Back to Reels
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Incoming Call UI */}
        {callState === 'incoming' && activeLead && (
          <div className="screen incoming-call-screen">
            <div className="caller-identity">
              <span className="caller-label">Incoming Call</span>
              <span className="caller-name">InstaCall AI</span>
              <span className="caller-sub">Dialing from Social Lead Form...</span>
            </div>

            <div className="caller-avatar-container">
              <div className="pulse-ring"></div>
              <div className="pulse-ring-2"></div>
              <div className="caller-avatar">🤖</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', width: '100%' }}>
              <div className="call-actions-row">
                <div className="action-item-wrap">
                  <button className="call-btn-circle decline" onClick={() => handleDeclineCall(true)}>
                    <PhoneSlashIcon />
                  </button>
                  <span className="call-action-label">Decline</span>
                </div>
                <div className="action-item-wrap">
                  <button className="call-btn-circle accept" onClick={handleAcceptCall}>
                    <PhoneIcon />
                  </button>
                  <span className="call-action-label">Accept</span>
                </div>
              </div>
              <div className="ai-status-subtitle">AI Assistant calling lead...</div>
            </div>
          </div>
        )}

        {/* Active Call UI */}
        {callState === 'active' && activeLead && (
          <div className="screen active-call-screen">
            <div className="active-call-header">
              <span className="active-call-name">InstaCall AI</span>
              <span className="active-call-timer">{formatCallTime(callDuration)}</span>
              
              {aiStatus === 'speaking' && <div className="ai-status-subtitle speaking">AI Speaking...</div>}
              {aiStatus === 'listening' && <div className="ai-status-subtitle listening">Listening to your reply...</div>}
              {aiStatus === 'thinking' && <div className="ai-status-subtitle">AI is typing/thinking...</div>}
              {aiStatus === 'idle' && <div className="ai-status-subtitle">Connected</div>}
            </div>

            {/* Concentric visual wave visualizer */}
            <div className={`waveform-container ${aiStatus}`}>
              <div className="waveform-bar"></div>
              <div className="waveform-bar"></div>
              <div className="waveform-bar"></div>
              <div className="waveform-bar"></div>
              <div className="waveform-bar"></div>
            </div>

            {/* Conversation Transcript */}
            <div className="call-transcript-panel">
              {transcript.map((msg, index) => (
                <div className={`transcript-bubble ${msg.role}`} key={index}>
                  {msg.text}
                </div>
              ))}
              <div ref={transcriptEndRef} />
            </div>

            {/* Call Screen Actions Grid */}
            <div className="active-call-grid">
              <div className="grid-btn-wrap">
                <button 
                  className={`grid-btn ${isMuted ? 'active' : ''}`} 
                  onClick={() => setIsMuted(!isMuted)}
                >
                  {isMuted ? <MuteMicIcon /> : <MicIcon />}
                </button>
                <span className="grid-btn-label">{isMuted ? 'Unmute' : 'Mute'}</span>
              </div>
              <div className="grid-btn-wrap">
                <button className="grid-btn" onClick={() => alert("Keypad opened (simulation)")}>
                  <KeypadIcon />
                </button>
                <span className="grid-btn-label">Keypad</span>
              </div>
              <div className="grid-btn-wrap">
                <button 
                  className={`grid-btn ${speakerActive ? 'active' : ''}`} 
                  onClick={() => setSpeakerActive(!speakerActive)}
                >
                  <SpeakerIcon />
                </button>
                <span className="grid-btn-label">Speaker</span>
              </div>
            </div>

            {/* End Call Button row */}
            <div className="end-call-row">
              <button className="end-call-btn" onClick={() => handleDeclineCall(true)}>
                <PhoneSlashIcon />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* COLUMN 2: DESKTOP ADMIN DASHBOARD */}
      <div className="admin-dashboard-container">
        {/* Settings sliding pane */}
        {isSettingsOpen && (
          <div className="settings-panel" style={{ borderRadius: '30px' }}>
            <div className="settings-header">
              <h3>API Settings</h3>
              <button className="form-close-btn" onClick={() => setIsSettingsOpen(false)}>×</button>
            </div>
            <p className="settings-desc">
              InstaCall AI qualifies leads instantly using the Web Speech API and the Gemini API. 
              Paste your key below to activate actual AI conversations. If left blank, the app runs on a simulated local rules engine.
            </p>
            <form onSubmit={handleSaveApiKey} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div className="form-group">
                <label>Gemini API Key</label>
                <input 
                  type="password" 
                  placeholder="AIzaSy..." 
                  value={geminiApiKey} 
                  onChange={(e) => setGeminiApiKey(e.target.value)} 
                />
              </div>
              <button type="submit" className="form-submit-btn">Save Configurations</button>
              {geminiApiKey && (
                <button 
                  type="button" 
                  className="form-submit-btn" 
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', marginTop: '-5px', boxShadow: 'none' }}
                  onClick={() => {
                    setGeminiApiKey('');
                    localStorage.removeItem('GEMINI_API_KEY');
                  }}
                >
                  Clear Key
                </button>
              )}
            </form>
          </div>
        )}

        <div className="dashboard-header">
          <div className="dashboard-title">
            <h1>InstaCall AI</h1>
            <p>Lead Integration Dashboard</p>
          </div>
          <button className="settings-trigger" onClick={() => setIsSettingsOpen(true)}>
            <SettingsIcon />
          </button>
        </div>

        {/* Countdown Card (if there is an active countdown lead) */}
        {leads.find(l => l.status === 'New') && isCountdownActive ? (
          (() => {
            const activeNewLead = [...leads].reverse().find(l => l.status === 'New');
            if (!activeNewLead) return null;
            return (
              <div className="countdown-card">
                <div className="countdown-header">InstaCall Trigger Queue</div>
                <div className="countdown-lead-name">{activeNewLead.name}</div>
                
                <div className="countdown-timer-circle">
                  <svg className="countdown-progress-svg">
                    <circle className="countdown-progress-bg" cx="45" cy="45" r="42" />
                    <circle 
                      className="countdown-progress-bar" 
                      cx="45" 
                      cy="45" 
                      r="42" 
                      style={{ strokeDashoffset: 264 - (264 * countdown) / 15 }}
                    />
                  </svg>
                  <div className="countdown-number">{countdown}</div>
                </div>
                
                <div className="countdown-status-badge">AI Dialing in {countdown}s</div>
              </div>
            );
          })()
        ) : (
          <div style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px dashed rgba(255,255,255,0.1)',
            borderRadius: '16px',
            padding: '24px',
            textAlign: 'center',
            marginBottom: '24px'
          }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>✨</div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'white' }}>No Active Call Queue</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Waiting for a new lead submission from the Reels feed to trigger AI calling.
            </p>
          </div>
        )}

        {/* Leads List Section */}
        <div className="leads-section-title">Lead Activity Feed</div>
        
        <div className="leads-list-container">
          {leads.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.8rem', padding: '20px 0' }}>
              No leads submitted yet.
            </p>
          ) : (
            leads.map((l) => (
              <div className="lead-card" key={l.id}>
                <div className="lead-info-col">
                  <span className="lead-card-name">{l.name}</span>
                  <span className="lead-card-interest">{l.interest}</span>
                  <span className="lead-card-time">
                    {new Date(l.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {l.status === 'New' && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-secondary)', fontWeight: 600 }}>
                      {(leads.find(lead => lead.status === 'New')?.id === l.id && isCountdownActive) ? countdown : (l.countdown !== undefined ? l.countdown : 15)}s
                    </span>
                  )}
                  {l.duration !== undefined && l.duration > 0 && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                      {l.duration}s
                    </span>
                  )}
                  <span className={`status-indicator ${l.status.toLowerCase().replace(' ', '-')}`}>
                    {l.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
