// ==================== QUIZ DATA (FROM SUPERQUIZ.pptx) ====================

const JEOPARDY_DATA = [
  {
    category: 'SPORT',
    questions: [
      { points: 100, q: 'Hvilken norsk fotballspiller spiller spiss for Manchester City?', a: 'Erling Braut Haaland' },
      { points: 200, q: 'Hvor mange spillere er det på banen samtidig fra ett lag i fotball (inkludert keeper)?', a: '11 spillere' },
      { points: 300, q: 'Hvilken øvelse har den norske OL-mesteren Karsten Warholm blitt verdensberømt i?', a: '400 meter hekk (friidrett)' },
      { points: 400, q: 'Hvilket land har vunnet flest VM-gull i fotball for herrer gjennom tidene?', a: 'Brasil (5 VM-gull)' },
      { points: 500, q: 'Hvor langt er et offisielt maratonløp (nærmeste hele kilometer godkjennes)?', a: '42,195 km (42 km)' },
    ],
  },
  {
    category: 'FILM',
    questions: [
      { points: 100, q: 'Hva heter snømannen som elsker sommer i Disney-filmen Frost (Frozen)?', a: 'Olaf' },
      { points: 200, q: 'Hva heter trolldomsskolen Harry Potter går på?', a: 'Galtvort (Hogwarts)' },
      { points: 300, q: 'Hvilken superhelt heter egentlig Peter Parker?', a: 'Spider-Man' },
      { points: 400, q: 'Hvilken skuespiller spiller hovedrollen som Barbie i Barbie-filmen fra 2023?', a: 'Margot Robbie' },
      { points: 500, q: 'Hvilken film fra 2023 handler om fysikeren bak atombomben og vant Oscar for beste film?', a: 'Oppenheimer (regi: Christopher Nolan)' },
    ],
  },
  {
    category: 'VITENSKAP',
    questions: [
      { points: 100, q: 'Hvilken planet i solsystemet kalles «den røde planeten»?', a: 'Mars' },
      { points: 200, q: 'Hvilken gass puster vi mennesker inn som cellene våre er avhengige av for å leve?', a: 'Oksygen (O₂)' },
      { points: 300, q: 'Hva kalles prosessen der planter bruker sollys til å lage sukker og oksygen?', a: 'Fotosyntese' },
      { points: 400, q: 'Hvor mange kamre har menneskehjertet?', a: '4 kamre (to forkamre og to hjertekamre)' },
      { points: 500, q: 'Hva er den omtrentlige lyshastigheten i vakuum (kilometer per sekund)?', a: 'Ca. 300 000 km/s (299 792 km/s)' },
    ],
  },
  {
    category: 'LETT BLANDING',
    questions: [
      { points: 100, q: 'Hva er hovedstaden i Japan?', a: 'Tokyo' },
      { points: 200, q: 'Hvilket dataspill er verdens mest solgte spill gjennom tidene?', a: 'Minecraft' },
      { points: 300, q: 'Hvor mange fylker har Norge i dag?', a: '15 fylker' },
      { points: 400, q: 'Hvilket verdenshav er det største på jorda?', a: 'Stillehavet' },
      { points: 500, q: 'Hva kalles tallsystemet datamaskiner bruker, der alt representeres med bare 0 og 1?', a: 'Det binære tallsystemet (totallssystemet)' },
    ],
  },
];

const SLIDES = [
  { id: 'start', group: 'Start', type: 'start' },
  { id: 'timer', group: '1 Minutt', type: 'timer' },
  { id: 'reveal-1', group: 'Hva ser du?', type: 'reveal', index: 1, total: 5, image: 'assets/reveal1.jpg?v=4', answer: 'Paris, Frankrike 🇫🇷', revealOrder: [2, 1, 0, 3] },
  { id: 'reveal-2', group: 'Hva ser du?', type: 'reveal', index: 2, total: 5, image: 'assets/reveal2.jpg?v=4', answer: 'London, Storbritannia 🇬🇧', revealOrder: [2, 0, 1, 3] },
  { id: 'reveal-3', group: 'Hva ser du?', type: 'reveal', index: 3, total: 5, image: 'assets/reveal3.jpg?v=4', answer: 'Roma, Italia 🇮🇹', revealOrder: [2, 1, 0, 3] },
  { id: 'reveal-4', group: 'Hva ser du?', type: 'reveal', index: 4, total: 5, image: 'assets/reveal4.jpg?v=4', answer: 'Sydney, Australia 🇦🇺', revealOrder: [2, 1, 0, 3] },
  { id: 'reveal-5', group: 'Hva ser du?', type: 'reveal', index: 5, total: 5, image: 'assets/reveal5.jpg?v=4', answer: 'New York, USA 🇺🇸', revealOrder: [2, 1, 0, 3] },
  {
    id: 'celeb-1',
    group: 'Kjendiser',
    type: 'celeb',
    index: 1,
    total: 5,
    pairs: [
      { image: 'assets/celeb1a.jpg', names: ['Leonardo DiCaprio', 'Sean Penn'] },
      { image: 'assets/celeb1b.jpg', names: ['Justin Bieber', 'Justin Timberlake'] },
    ],
  },
  {
    id: 'celeb-2',
    group: 'Kjendiser',
    type: 'celeb',
    index: 2,
    total: 5,
    pairs: [
      { image: 'assets/celeb2a.jpg', names: ['Claire Danes', 'Jennifer Lawrence'] },
      { image: 'assets/celeb2b.jpg', names: ['Charlie Sheen', 'Ashton Kutcher'] },
    ],
  },
  {
    id: 'celeb-3',
    group: 'Kjendiser',
    type: 'celeb',
    index: 3,
    total: 5,
    pairs: [
      { image: 'assets/celeb3a.jpg', names: ['50 Cent', 'Shaquille O’Neal'] },
      { image: 'assets/celeb3b.jpg', names: ['Rihanna', 'Katy Perry'] },
    ],
  },
  {
    id: 'celeb-4',
    group: 'Kjendiser',
    type: 'celeb',
    index: 4,
    total: 5,
    pairs: [
      { image: 'assets/celeb4a.jpg', names: ['Arnold Schwarzenegger', 'Sylvester Stallone'] },
      { image: 'assets/celeb4b.jpg', names: ['Pharrell Williams', 'Channing Tatum'] },
    ],
  },
  {
    id: 'celeb-5',
    group: 'Kjendiser',
    type: 'celeb',
    index: 5,
    total: 5,
    pairs: [
      { image: 'assets/celeb5a.jpg', names: ['Natalie Portman', 'Scarlett Johansson'] },
      { image: 'assets/celeb5b.jpg', names: ['Halle Berry', 'Jennifer Lopez'] },
    ],
  },
  { id: 'jeopardy', group: 'Jeopardy', type: 'jeopardy' },
  {
    id: 'music',
    group: 'Filmmusikk',
    type: 'music',
    tracks: [
      { num: 1, label: 'Nummer 1', spotifyQuery: "He's a Pirate Klaus Badelt", answer: 'Pirates of the Caribbean 🏴‍☠️' },
      { num: 2, label: 'Nummer 2', spotifyQuery: "Hedwig's Theme John Williams", answer: 'Harry Potter ⚡' },
      { num: 3, label: 'Nummer 3', spotifyQuery: 'The Avengers Alan Silvestri', answer: 'The Avengers (Marvel) 🛡️' },
      { num: 4, label: 'Nummer 4', spotifyQuery: 'Sunflower Post Malone Swae Lee', answer: 'Spider-Man: Into the Spider-Verse 🕷️' },
      { num: 5, label: 'Nummer 5', spotifyQuery: 'All Star Smash Mouth', answer: 'Shrek 🟢' },
      { num: 6, label: 'Nummer 6', spotifyQuery: 'Cornfield Chase Hans Zimmer', answer: 'Interstellar 🚀' },
    ],
  },
  {
    id: 'finale',
    group: 'Finale',
    type: 'finale',
    betText: 'Skriv på en lapp hvor mye av poengene dere skal satse',
    question: 'Hvilken bokstav i det engelske alfabetet er den eneste du ikke finner igjen i noen av navnene på USAs stater?',
    answer: 'Q',
  },
];

const NAV_GROUPS = [
  { label: 'Start', slideIndex: 0 },
  { label: '1 Minutt', slideIndex: 1 },
  { label: 'Hva ser du?', slideIndex: 2 },
  { label: 'Kjendiser', slideIndex: 7 },
  { label: 'Jeopardy', slideIndex: 12 },
  { label: 'Filmmusikk', slideIndex: 13 },
  { label: 'Finale', slideIndex: 14 },
];

// ==================== STATE ====================

const STORAGE_KEY = 'superquiz_state_v3';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return null;
}

const saved = loadState();
const state = {
  currentSlide: saved?.currentSlide ?? 0,
  jeopardyUsed: saved?.jeopardyUsed ?? {}, // key: `${catIdx}-${rowIdx}`
  revealState: {}, // always starts with all city tiles closed and images hidden
  celebRevealed: {}, // always starts hidden
  finaleStep: 0, // always starts at step 0
  teams: saved?.teams ?? [
    { id: 1, name: 'Lag 1', score: 0 },
    { id: 2, name: 'Lag 2', score: 0 },
  ],
};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentSlide: state.currentSlide,
      jeopardyUsed: state.jeopardyUsed,
      teams: state.teams,
    }));
  } catch (_) {}
}

// Runtime-only timer & audio state
let timerInterval = null;
let timerSecondsLeft = 60;
let timerRunning = false;
const timerAudioStart = new Audio('assets/audio1.wav');
const timerAudioStop = new Audio('assets/audio2.wav');

let activeAudio = null;
let activeTrackNum = null;
const trackAudios = {};
const trackAnswerShown = {};

// ==================== SPOTIFY PKCE + WEB PLAYBACK SDK ====================
const SPOTIFY_CLIENT_ID = 'bfd9cb2f3a86494cbf5cbd75d7c19703';
const SPOTIFY_SCOPES = 'streaming user-read-email user-read-private user-modify-playback-state user-read-playback-state';
const SPOTIFY_STORAGE_KEY = 'superquiz_spotify_auth_v2';
const SPOTIFY_CUSTOM_TRACKS_KEY = 'superquiz_spotify_tracks_v2';

let spotifyPlayer = null;
let spotifyDeviceId = null;
let spotifySdkLoaded = false;
let spotifyStatusText = 'Ikke tilkoblet Spotify';
let spotifyCurrentUri = null;
let spotifyIsPlaying = false;
let spotifyPosMs = 0;
let spotifyDurMs = 0;
let spotifyPollInterval = null;
const spotifyResolvedUris = {};

function getSpotifyRedirectUri() {
  return window.location.origin + window.location.pathname;
}

function getSpotifyAuth() {
  try {
    return JSON.parse(localStorage.getItem(SPOTIFY_STORAGE_KEY) || 'null');
  } catch (_) { return null; }
}

function saveSpotifyAuth(data) {
  localStorage.setItem(SPOTIFY_STORAGE_KEY, JSON.stringify(data));
}

function clearSpotifyAuth() {
  localStorage.removeItem(SPOTIFY_STORAGE_KEY);
  stopSpotify();
  if (spotifyPlayer) {
    try { spotifyPlayer.disconnect(); } catch (_) {}
    spotifyPlayer = null;
  }
  spotifyDeviceId = null;
  spotifyStatusText = 'Ikke tilkoblet Spotify';
  if (SLIDES[state.currentSlide]?.type === 'music') render();
}

function loadCustomSpotifyTracks() {
  try {
    return JSON.parse(localStorage.getItem(SPOTIFY_CUSTOM_TRACKS_KEY) || '{}');
  } catch (_) { return {}; }
}

function saveCustomSpotifyTrack(num, data) {
  const all = loadCustomSpotifyTracks();
  all[num] = data;
  localStorage.setItem(SPOTIFY_CUSTOM_TRACKS_KEY, JSON.stringify(all));
}

function getEffectiveTrack(baseTrack) {
  const custom = loadCustomSpotifyTracks()[baseTrack.num];
  return custom ? { ...baseTrack, ...custom } : baseTrack;
}

function generateRandomString(len) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const arr = new Uint8Array(len);
  crypto.getRandomValues(arr);
  return Array.from(arr, x => chars[x % chars.length]).join('');
}

async function sha256Base64Url(str) {
  const data = new TextEncoder().encode(str);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return btoa(String.fromCharCode(...new Uint8Array(digest)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function loginWithSpotify() {
  const verifier = generateRandomString(64);
  const challenge = await sha256Base64Url(verifier);
  sessionStorage.setItem('spotify_pkce_verifier', verifier);

  const params = new URLSearchParams({
    client_id: SPOTIFY_CLIENT_ID,
    response_type: 'code',
    redirect_uri: getSpotifyRedirectUri(),
    code_challenge_method: 'S256',
    code_challenge: challenge,
    scope: SPOTIFY_SCOPES,
    show_dialog: 'true',
  });
  window.location.href = `https://accounts.spotify.com/authorize?${params.toString()}`;
}

async function handleSpotifyCallback() {
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  const error = params.get('error');
  if (error) {
    spotifyStatusText = `Spotify-innlogging avbrutt (${error})`;
    window.history.replaceState({}, document.title, window.location.pathname);
    return;
  }
  if (!code) return;

  const verifier = sessionStorage.getItem('spotify_pkce_verifier');
  window.history.replaceState({}, document.title, window.location.pathname);
  if (!verifier) return;

  try {
    const res = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: SPOTIFY_CLIENT_ID,
        grant_type: 'authorization_code',
        code,
        redirect_uri: getSpotifyRedirectUri(),
        code_verifier: verifier,
      }),
    });
    const data = await res.json();
    if (data.access_token) {
      saveSpotifyAuth({
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: Date.now() + (data.expires_in - 60) * 1000,
      });
      state.currentSlide = 13; // Jump straight to Filmmusikk after login
      saveState();
      initSpotifyPlayer();
      render();
    } else {
      spotifyStatusText = `Kunne ikke logge inn: ${data.error_description || data.error || 'Ukjent feil'}`;
    }
  } catch (e) {
    spotifyStatusText = 'Nettverksfeil ved Spotify-innlogging';
  }
}

async function getValidSpotifyToken() {
  const auth = getSpotifyAuth();
  if (!auth?.access_token) return null;
  if (Date.now() < auth.expires_at) return auth.access_token;
  if (!auth.refresh_token) return null;

  try {
    const res = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: SPOTIFY_CLIENT_ID,
        grant_type: 'refresh_token',
        refresh_token: auth.refresh_token,
      }),
    });
    const data = await res.json();
    if (data.access_token) {
      const updated = {
        access_token: data.access_token,
        refresh_token: data.refresh_token || auth.refresh_token,
        expires_at: Date.now() + (data.expires_in - 60) * 1000,
      };
      saveSpotifyAuth(updated);
      return updated.access_token;
    }
  } catch (_) {}
  return null;
}

function initSpotifyPlayer() {
  if (!spotifySdkLoaded || spotifyPlayer || !getSpotifyAuth()) return;
  spotifyStatusText = 'Kobler til Spotify-spiller...';
  if (SLIDES[state.currentSlide]?.type === 'music') render();

  spotifyPlayer = new Spotify.Player({
    name: 'SUPERQUIZ Spiller',
    getOAuthToken: async cb => {
      const token = await getValidSpotifyToken();
      if (token) cb(token);
    },
    volume: 0.85,
  });

  spotifyPlayer.addListener('ready', ({ device_id }) => {
    spotifyDeviceId = device_id;
    spotifyStatusText = 'Spotify tilkoblet (reklamefri Premium-spiller klar!)';
    if (SLIDES[state.currentSlide]?.type === 'music') render();
  });

  spotifyPlayer.addListener('not_ready', () => {
    spotifyDeviceId = null;
    spotifyStatusText = 'Spotify-spiller frakoblet';
    if (SLIDES[state.currentSlide]?.type === 'music') render();
  });

  spotifyPlayer.addListener('authentication_error', ({ message }) => {
    spotifyStatusText = `Spotify-autentisering feilet: ${message}`;
    if (SLIDES[state.currentSlide]?.type === 'music') render();
  });

  spotifyPlayer.addListener('account_error', () => {
    spotifyStatusText = 'Krever Spotify Premium for avspilling i nettleser';
    if (SLIDES[state.currentSlide]?.type === 'music') render();
  });

  spotifyPlayer.addListener('player_state_changed', st => {
    if (!st) return;
    spotifyIsPlaying = !st.paused;
    spotifyPosMs = st.position || 0;
    spotifyDurMs = st.duration || 0;
    if (st.paused && activeAudio === 'spotify' && spotifyPosMs === 0 && st.track_window?.previous_tracks?.length) {
      activeAudio = null;
      activeTrackNum = null;
    }
    syncAllTrackCards();
  });

  spotifyPlayer.connect();
}

window.onSpotifyWebPlaybackSDKReady = () => {
  spotifySdkLoaded = true;
  if (getSpotifyAuth()) initSpotifyPlayer();
};

function stopSpotify() {
  if (spotifyPollInterval) {
    clearInterval(spotifyPollInterval);
    spotifyPollInterval = null;
  }
  if (spotifyPlayer && spotifyIsPlaying) {
    spotifyPlayer.pause().catch(() => {});
  }
  spotifyIsPlaying = false;
  if (activeAudio === 'spotify') {
    activeAudio = null;
    activeTrackNum = null;
  }
}

async function resolveSpotifyTrackUri(track) {
  if (track.spotifyUri) return track.spotifyUri;
  if (spotifyResolvedUris[track.num]) return spotifyResolvedUris[track.num];
  const token = await getValidSpotifyToken();
  if (!token) throw new Error('Mangler Spotify-token (prøv å logge inn på nytt)');
  const res = await fetch(`https://api.spotify.com/v1/search?q=${encodeURIComponent(track.spotifyQuery)}&type=track&limit=1`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Spotify-søk feilet (${res.status}): ${txt.slice(0, 140)}`);
  }
  const data = await res.json();
  const uri = data?.tracks?.items?.[0]?.uri || null;
  if (!uri) throw new Error(`Fant ingen låt for "${track.spotifyQuery}"`);
  spotifyResolvedUris[track.num] = uri;
  return uri;
}

function setSpotifyStatus(msg) {
  spotifyStatusText = msg;
  const el = document.querySelector('.spotify-status span:last-child');
  if (el) el.textContent = msg;
}

function parseSpotifyInput(input) {
  const trimmed = input.trim();
  const urlMatch = trimmed.match(/spotify\.com\/track\/([a-zA-Z0-9]+)/);
  if (urlMatch) return { spotifyUri: `spotify:track:${urlMatch[1]}`, spotifyQuery: null };
  const uriMatch = trimmed.match(/^spotify:track:([a-zA-Z0-9]+)$/);
  if (uriMatch) return { spotifyUri: trimmed, spotifyQuery: null };
  return { spotifyUri: null, spotifyQuery: trimmed };
}

function syncAllTrackCards() {
  const slide = SLIDES[state.currentSlide];
  if (!slide || slide.type !== 'music') return;
  slide.tracks.forEach(baseT => {
    const t = getEffectiveTrack(baseT);
    const card = document.getElementById(`trackCard-${t.num}`);
    if (!card) return;
    const playBtn = card.querySelector(`[data-play="${t.num}"]`);
    const seek = document.getElementById(`trackSeek-${t.num}`);
    const timeEl = document.getElementById(`trackTime-${t.num}`);

    if (t.spotifyUri || t.spotifyQuery) {
      const isPlaying = activeAudio === 'spotify' && activeTrackNum === t.num && spotifyIsPlaying;
      card.classList.toggle('playing', isPlaying);
      playBtn.textContent = isPlaying ? '⏸' : '▶';
      if (activeTrackNum === t.num && spotifyDurMs > 0) {
        timeEl.textContent = `${formatAudioTime(spotifyPosMs / 1000)} / ${formatAudioTime(spotifyDurMs / 1000)}`;
        seek.value = (spotifyPosMs / spotifyDurMs) * 100;
      }
    } else if (trackAudios[t.num]) {
      const audio = trackAudios[t.num];
      const dur = audio.duration || 0;
      const cur = audio.currentTime || 0;
      timeEl.textContent = `${formatAudioTime(cur)} / ${formatAudioTime(dur)}`;
      if (dur > 0) seek.value = (cur / dur) * 100;
      const isPlaying = !audio.paused && activeTrackNum === t.num;
      card.classList.toggle('playing', isPlaying);
      playBtn.textContent = isPlaying ? '⏸' : '▶';
    }
  });
}

let activeModalCell = null; // { catIdx, rowIdx }

// ==================== DOM REFS ====================

const stageEl = document.getElementById('stage');
const roundNavEl = document.getElementById('roundNav');
const slideCounterEl = document.getElementById('slideCounter');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const brandBtn = document.getElementById('brandBtn');
const scoreboardToggle = document.getElementById('scoreboardToggle');
const scoreboardDrawer = document.getElementById('scoreboardDrawer');
const closeScoreboardBtn = document.getElementById('closeScoreboardBtn');
const newTeamInput = document.getElementById('newTeamInput');
const addTeamBtn = document.getElementById('addTeamBtn');
const teamsListEl = document.getElementById('teamsList');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const resetAllBtn = document.getElementById('resetAllBtn');

// Modal DOM
const jeopardyModal = document.getElementById('jeopardyModal');
const modalCategoryEl = document.getElementById('modalCategory');
const modalPointsEl = document.getElementById('modalPoints');
const modalQuestionEl = document.getElementById('modalQuestion');
const modalAnswerBox = document.getElementById('modalAnswerBox');
const modalAnswerText = document.getElementById('modalAnswerText');
const modalAwardRow = document.getElementById('modalAwardRow');
const toggleAnswerBtn = document.getElementById('toggleAnswerBtn');
const toggleUsedBtn = document.getElementById('toggleUsedBtn');
const closeModalBtn = document.getElementById('closeModalBtn');

// ==================== NAVIGATION ====================

function stopAllMedia() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
  }
  if (activeAudio) {
    if (activeAudio === 'spotify') {
      stopSpotify();
    } else {
      activeAudio.pause();
      activeAudio = null;
      activeTrackNum = null;
    }
  }
}

function goToSlide(idx) {
  const clamped = Math.max(0, Math.min(SLIDES.length - 1, idx));
  if (clamped !== state.currentSlide) {
    stopAllMedia();
    state.currentSlide = clamped;
    saveState();
  }
  render();
}

function renderTopNav() {
  const currentGroup = SLIDES[state.currentSlide].group;
  roundNavEl.innerHTML = NAV_GROUPS.map(g => {
    const isActive = g.label === currentGroup;
    return `<button class="round-pill ${isActive ? 'active' : ''}" data-slide="${g.slideIndex}">${g.label}</button>`;
  }).join('');

  roundNavEl.querySelectorAll('.round-pill').forEach(btn => {
    btn.addEventListener('click', () => goToSlide(Number(btn.dataset.slide)));
  });

  slideCounterEl.textContent = `${state.currentSlide + 1} / ${SLIDES.length}`;
  prevBtn.disabled = state.currentSlide === 0;
  nextBtn.disabled = state.currentSlide === SLIDES.length - 1;
}

// ==================== RENDER SLIDES ====================

function render() {
  renderTopNav();
  const slide = SLIDES[state.currentSlide];

  if (slide.type === 'start') renderStart();
  else if (slide.type === 'timer') renderTimer();
  else if (slide.type === 'reveal') renderReveal(slide);
  else if (slide.type === 'celeb') renderCeleb(slide);
  else if (slide.type === 'jeopardy') renderJeopardy();
  else if (slide.type === 'music') renderMusic(slide);
  else if (slide.type === 'finale') renderFinale(slide);
}

// 1. START SLIDE
function renderStart() {
  stageEl.innerHTML = `
    <div class="slide-container">
      <div class="hero-card">
        <div class="hero-badge">Velkommen til kveldens quiz</div>
        <h1 class="hero-title">SUPERQUIZ</h1>
        <p class="slide-subtitle" style="margin-bottom:0">
          6 runder med tempo, bilder, kjendiser, Jeopardy, filmmusikk og stor finale!
        </p>
        <div class="hero-rounds">
          <span class="hero-round-chip">⏱️ 1 Minutt</span>
          <span class="hero-round-chip">🖼️ Hva ser du her?</span>
          <span class="hero-round-chip">🎭 Hvilke kjendiser?</span>
          <span class="hero-round-chip">🏆 Jeopardy 100–500</span>
          <span class="hero-round-chip">🎵 Filmmusikk</span>
          <span class="hero-round-chip">🔥 Finale</span>
        </div>
        <button class="btn-gold large" id="startQuizBtn">Start Superquiz →</button>
      </div>
    </div>
  `;
  document.getElementById('startQuizBtn').addEventListener('click', () => goToSlide(1));
}

// 2. 1-MINUTE TIMER SLIDE
function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateTimerUI() {
  const disp = document.getElementById('timerDisplay');
  const bar = document.getElementById('timerBarFill');
  const stopp = document.getElementById('stoppBanner');
  const startPauseBtn = document.getElementById('timerStartPauseBtn');
  if (!disp || !bar) return;

  disp.textContent = formatClock(timerSecondsLeft);
  const pct = (timerSecondsLeft / 60) * 100;
  bar.style.width = `${pct}%`;

  const mode = timerSecondsLeft <= 10 ? 'danger' : timerSecondsLeft <= 20 ? 'warning' : '';
  disp.className = `timer-display ${mode}`;
  bar.className = `timer-bar-fill ${mode}`;

  if (timerSecondsLeft === 0) {
    stopp.classList.add('visible');
    startPauseBtn.textContent = 'Start på nytt';
  } else {
    stopp.classList.remove('visible');
    startPauseBtn.textContent = timerRunning ? '⏸ Pause' : (timerSecondsLeft < 60 ? '▶ Fortsett' : '▶ Start 1 minutt');
  }
}

function renderTimer() {
  stageEl.innerHTML = `
    <div class="slide-container">
      <div class="timer-card">
        <h2 class="slide-heading">Svar på så mange spørsmål dere klarer på 1 minutt</h2>
        <div class="timer-display" id="timerDisplay">${formatClock(timerSecondsLeft)}</div>
        <div class="stopp-banner" id="stoppBanner">STOPP!</div>
        <div class="timer-bar-wrap">
          <div class="timer-bar-fill" id="timerBarFill"></div>
        </div>
        <div class="timer-controls">
          <button class="btn-gold large" id="timerStartPauseBtn">▶ Start 1 minutt</button>
          <button class="btn-outline" id="timerResetBtn">↺ Nullstill (60s)</button>
        </div>
      </div>
    </div>
  `;

  updateTimerUI();

  document.getElementById('timerStartPauseBtn').addEventListener('click', () => {
    if (timerSecondsLeft === 0) {
      timerSecondsLeft = 60;
    }
    if (timerRunning) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerRunning = false;
      updateTimerUI();
      return;
    }
    if (timerSecondsLeft === 60) {
      timerAudioStart.currentTime = 0;
      timerAudioStart.play().catch(() => {});
    }
    timerRunning = true;
    updateTimerUI();
    timerInterval = setInterval(() => {
      timerSecondsLeft = Math.max(0, timerSecondsLeft - 1);
      updateTimerUI();
      if (timerSecondsLeft === 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerRunning = false;
        timerAudioStop.currentTime = 0;
        timerAudioStop.play().catch(() => {});
        updateTimerUI();
      }
    }, 1000);
  });

  document.getElementById('timerResetBtn').addEventListener('click', () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerRunning = false;
    timerSecondsLeft = 60;
    updateTimerUI();
  });
}

// 3-7. IMAGE REVEAL SLIDES
function renderReveal(slide) {
  const order = slide.revealOrder || [0, 1, 2, 3];
  const tilesHtml = [0, 1, 2, 3].map(i => {
    const key = `${slide.id}-${i}`;
    const isRev = !!state.revealState[key];
    const stepNum = order.indexOf(i) + 1;
    return `
      <button class="reveal-tile ${isRev ? 'revealed' : ''}" data-tile="${i}" aria-label="Avslør rute ${stepNum}">
        <span>${stepNum}</span>
        <span class="tile-hint">Klikk for å åpne</span>
      </button>
    `;
  }).join('');

  const anyTileRevealed = [0, 1, 2, 3].some(i => !!state.revealState[`${slide.id}-${i}`]);
  const showAnswer = !!state.revealState[`${slide.id}-answer`];

  stageEl.innerHTML = `
    <div class="slide-container">
      <h2 class="slide-heading">Hvilken by ser du her?</h2>
      <p class="slide-subtitle">By ${slide.index} av ${slide.total} — åpne rutene fra 1 til 4 (det mest kjente landemerket ligger i rute 4!)</p>
      <div class="reveal-stage">
        <img class="reveal-img ${anyTileRevealed ? '' : 'all-hidden'}" id="revealImg" src="${slide.image}" alt="Hvilken by ser du her bilde ${slide.index}" />
        <div class="reveal-grid">${tilesHtml}</div>
      </div>
      ${showAnswer && slide.answer ? `<div class="reveal-answer-pill">Fasit: ${slide.answer}</div>` : ''}
      <div class="controls-row">
        <button class="btn-outline" id="revealOneBtn">Avslør én rute</button>
        <button class="btn-gold" id="revealAllBtn">Vis hele bildet</button>
        <button class="btn-outline" id="revealAnswerBtn">${showAnswer ? 'Skjul fasit' : 'Vis fasit'}</button>
        <button class="btn-ghost" id="hideAllBtn">Skjul igjen</button>
      </div>
    </div>
  `;

  const revealImgEl = document.getElementById('revealImg');

  stageEl.querySelectorAll('.reveal-tile').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.tile);
      state.revealState[`${slide.id}-${i}`] = true;
      revealImgEl.classList.remove('all-hidden');
      btn.classList.add('revealed');
    });
  });

  document.getElementById('revealOneBtn').addEventListener('click', () => {
    const hidden = order.filter(i => !state.revealState[`${slide.id}-${i}`]);
    if (!hidden.length) return;
    // Progressive reveal: follow slide's clue order (1 -> 2 -> 3 -> 4) so first tile has a real city clue and tile 4 has the landmark
    const pick = hidden[0];
    state.revealState[`${slide.id}-${pick}`] = true;
    revealImgEl.classList.remove('all-hidden');
    const el = stageEl.querySelector(`.reveal-tile[data-tile="${pick}"]`);
    if (el) el.classList.add('revealed');
  });

  document.getElementById('revealAllBtn').addEventListener('click', () => {
    [0, 1, 2, 3].forEach(i => { state.revealState[`${slide.id}-${i}`] = true; });
    revealImgEl.classList.remove('all-hidden');
    stageEl.querySelectorAll('.reveal-tile').forEach(el => el.classList.add('revealed'));
  });

  document.getElementById('revealAnswerBtn').addEventListener('click', () => {
    state.revealState[`${slide.id}-answer`] = !state.revealState[`${slide.id}-answer`];
    if (state.revealState[`${slide.id}-answer`]) {
      [0, 1, 2, 3].forEach(i => { state.revealState[`${slide.id}-${i}`] = true; });
    }
    saveState();
    renderReveal(slide);
  });

  document.getElementById('hideAllBtn').addEventListener('click', () => {
    [0, 1, 2, 3].forEach(i => { delete state.revealState[`${slide.id}-${i}`]; });
    delete state.revealState[`${slide.id}-answer`];
    saveState();
    renderReveal(slide);
  });
}

// 8-12. CELEBRITY MORPH SLIDES
function renderCeleb(slide) {
  const cardsHtml = slide.pairs.map((p, idx) => {
    const key = `${slide.id}-${idx}`;
    const isRev = !!state.celebRevealed[key];
    return `
      <div class="celeb-card" data-pair="${idx}">
        <div class="celeb-photo-wrap">
          <img src="${p.image}" alt="Kjendis-miks ${idx + 1}" />
        </div>
        <div class="celeb-answer-area">
          ${isRev ? `
            <div class="celeb-names">
              <span class="celeb-name-pill">${p.names[0]}</span>
              <span class="celeb-plus">+</span>
              <span class="celeb-name-pill">${p.names[1]}</span>
            </div>
          ` : `
            <button class="btn-outline" type="button">Vis fasit (2 kjendiser)</button>
          `}
        </div>
      </div>
    `;
  }).join('');

  stageEl.innerHTML = `
    <div class="slide-container">
      <h2 class="slide-heading">Hvilke kjendiser?</h2>
      <p class="slide-subtitle">Runde ${slide.index} av ${slide.total} — hvert bilde er en blanding av to kjendiser. Klikk på bildet for fasit!</p>
      <div class="celeb-grid">${cardsHtml}</div>
      <div class="controls-row">
        <button class="btn-gold" id="revealBothCelebsBtn">Vis begge fasiter</button>
        <button class="btn-ghost" id="hideCelebsBtn">Skjul fasiter</button>
      </div>
    </div>
  `;

  stageEl.querySelectorAll('.celeb-card').forEach(card => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.pair);
      const key = `${slide.id}-${idx}`;
      state.celebRevealed[key] = !state.celebRevealed[key];
      saveState();
      renderCeleb(slide);
    });
  });

  document.getElementById('revealBothCelebsBtn').addEventListener('click', () => {
    state.celebRevealed[`${slide.id}-0`] = true;
    state.celebRevealed[`${slide.id}-1`] = true;
    saveState();
    renderCeleb(slide);
  });

  document.getElementById('hideCelebsBtn').addEventListener('click', () => {
    delete state.celebRevealed[`${slide.id}-0`];
    delete state.celebRevealed[`${slide.id}-1`];
    saveState();
    renderCeleb(slide);
  });
}

// 13. JEOPARDY SLIDE (100 - 500)
function renderJeopardy() {
  const usedCount = Object.values(state.jeopardyUsed).filter(Boolean).length;

  let boardHtml = JEOPARDY_DATA.map(col => `<div class="jeopardy-cat">${col.category}</div>`).join('');

  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < JEOPARDY_DATA.length; col++) {
      const item = JEOPARDY_DATA[col].questions[row];
      const key = `${col}-${row}`;
      const isUsed = !!state.jeopardyUsed[key];
      boardHtml += `
        <button class="jeopardy-tile ${isUsed ? 'used' : ''}" data-col="${col}" data-row="${row}" aria-label="${JEOPARDY_DATA[col].category} ${item.points} poeng">
          ${item.points}
        </button>
      `;
    }
  }

  stageEl.innerHTML = `
    <div class="slide-container">
      <div class="jeopardy-header-row">
        <div>
          <h2 class="slide-heading" style="text-align:left; margin-bottom:2px">JEOPARDY</h2>
          <div class="jeopardy-progress">${usedCount} / 20 spørsmål besvart</div>
        </div>
        <button class="btn-outline" id="resetBoardBtn">↺ Nullstill brett</button>
      </div>
      <div class="jeopardy-board">${boardHtml}</div>
    </div>
  `;

  stageEl.querySelectorAll('.jeopardy-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      openJeopardyModal(Number(tile.dataset.col), Number(tile.dataset.row));
    });
  });

  document.getElementById('resetBoardBtn').addEventListener('click', () => {
    state.jeopardyUsed = {};
    saveState();
    renderJeopardy();
  });
}

function openJeopardyModal(catIdx, rowIdx) {
  activeModalCell = { catIdx, rowIdx };
  const cat = JEOPARDY_DATA[catIdx];
  const item = cat.questions[rowIdx];
  const key = `${catIdx}-${rowIdx}`;
  const isUsed = !!state.jeopardyUsed[key];

  modalCategoryEl.textContent = cat.category;
  modalPointsEl.textContent = `${item.points} POENG`;
  modalQuestionEl.textContent = item.q;
  modalAnswerText.textContent = item.a;
  modalAnswerBox.classList.add('hidden');
  toggleAnswerBtn.textContent = 'Vis fasit';
  toggleUsedBtn.classList.toggle('hidden', !isUsed);

  // Quick award buttons for teams
  if (state.teams.length > 0) {
    modalAwardRow.innerHTML = state.teams.map(t => `
      <button class="award-btn" data-team="${t.id}">+${item.points} til ${escapeHtml(t.name)}</button>
    `).join('');
    modalAwardRow.querySelectorAll('.award-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const team = state.teams.find(t => t.id === Number(btn.dataset.team));
        if (team) {
          team.score += item.points;
          saveState();
          renderTeams();
          btn.classList.add('awarded');
          btn.textContent = `✓ +${item.points} til ${team.name} (${team.score})`;
        }
      });
    });
  } else {
    modalAwardRow.innerHTML = '';
  }

  jeopardyModal.classList.add('open');
  jeopardyModal.setAttribute('aria-hidden', 'false');
}

function closeJeopardyModal(markAsUsed = true) {
  if (activeModalCell && markAsUsed) {
    const key = `${activeModalCell.catIdx}-${activeModalCell.rowIdx}`;
    state.jeopardyUsed[key] = true;
    saveState();
  }
  jeopardyModal.classList.remove('open');
  jeopardyModal.setAttribute('aria-hidden', 'true');
  activeModalCell = null;
  if (SLIDES[state.currentSlide].type === 'jeopardy') renderJeopardy();
}

toggleAnswerBtn.addEventListener('click', () => {
  const hidden = modalAnswerBox.classList.toggle('hidden');
  toggleAnswerBtn.textContent = hidden ? 'Vis fasit' : 'Skjul fasit';
});

toggleUsedBtn.addEventListener('click', () => {
  if (!activeModalCell) return;
  const key = `${activeModalCell.catIdx}-${activeModalCell.rowIdx}`;
  delete state.jeopardyUsed[key];
  saveState();
  closeJeopardyModal(false);
});

closeModalBtn.addEventListener('click', () => closeJeopardyModal(true));
jeopardyModal.addEventListener('click', e => {
  if (e.target === jeopardyModal) closeJeopardyModal(true);
});

// 14. FILM MUSIC SLIDE
function formatAudioTime(sec) {
  if (!isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function renderMusic(slide) {
  const isLoggedIn = !!getSpotifyAuth();
  const isReady = !!spotifyDeviceId;

  const cardsHtml = slide.tracks.map(baseT => {
    const t = getEffectiveTrack(baseT);
    const isSpotify = !!(t.spotifyUri || t.spotifyQuery);
    const isAnsShown = !!trackAnswerShown[t.num];
    return `
    <div class="track-card" id="trackCard-${t.num}">
      <div class="track-top">
        <div class="track-title-group">
          <button class="play-circle-btn" data-play="${t.num}" aria-label="Spill av ${t.label}">▶</button>
          <div>
            <div class="track-name">${t.label}</div>
            <div class="track-time" id="trackTime-${t.num}">${isSpotify ? 'Spotify-lyd (skjult tittel)' : '0:00 / 0:00'}</div>
          </div>
        </div>
        <div class="eq-bars" aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </div>
      </div>
      <div class="track-progress-row">
        <input class="track-seek" type="range" min="0" max="100" value="0" step="0.1" id="trackSeek-${t.num}" />
        <button class="track-restart-btn" data-restart="${t.num}" title="Start fra begynnelsen">↺</button>
      </div>
      <div class="track-footer-row">
        ${isSpotify ? `<span class="track-badge">Spotify</span>` : `<span style="font-size:0.74rem; color:var(--text-muted)">Lokal MP3</span>`}
        ${isAnsShown && t.answer ? `<span class="track-answer-text">${escapeHtml(t.answer)}</span>` : ''}
        <div style="display:flex; gap:6px; margin-left:auto;">
          ${t.answer ? `<button class="btn-ghost" style="padding:4px 10px; font-size:0.8rem;" data-ans="${t.num}">${isAnsShown ? 'Skjul fasit' : 'Vis fasit'}</button>` : ''}
          <button class="btn-ghost" style="padding:4px 10px; font-size:0.8rem;" data-edit="${t.num}" title="Bytt til en annen Spotify-låt">✎ Bytt</button>
        </div>
      </div>
    </div>
  `;
  }).join('');

  stageEl.innerHTML = `
    <div class="slide-container">
      <h2 class="slide-heading">🎵 Filmmusikk</h2>
      <p class="slide-subtitle">200 poeng pr. riktig film — klikk på et spor for å spille av</p>
      <div class="spotify-bar">
        <div class="spotify-status">
          <span class="spotify-dot ${isReady ? 'connected' : ''}"></span>
          <span>${escapeHtml(spotifyStatusText)}</span>
        </div>
        <div>
          ${isLoggedIn
            ? `<button class="btn-ghost" id="spotifyLogoutBtn">Logg ut av Spotify</button>`
            : `<button class="btn-spotify" id="spotifyLoginBtn">Logg inn med Spotify</button>`
          }
        </div>
      </div>
      <div class="tracks-grid">${cardsHtml}</div>
    </div>
  `;

  const loginBtn = document.getElementById('spotifyLoginBtn');
  if (loginBtn) loginBtn.addEventListener('click', loginWithSpotify);
  const logoutBtn = document.getElementById('spotifyLogoutBtn');
  if (logoutBtn) logoutBtn.addEventListener('click', clearSpotifyAuth);

  slide.tracks.forEach(baseT => {
    const t = getEffectiveTrack(baseT);
    const isSpotify = !!(t.spotifyUri || t.spotifyQuery);
    const card = document.getElementById(`trackCard-${t.num}`);
    const playBtn = card.querySelector(`[data-play="${t.num}"]`);
    const restartBtn = card.querySelector(`[data-restart="${t.num}"]`);
    const seek = document.getElementById(`trackSeek-${t.num}`);
    const ansBtn = card.querySelector(`[data-ans="${t.num}"]`);
    const editBtn = card.querySelector(`[data-edit="${t.num}"]`);

    if (ansBtn) {
      ansBtn.addEventListener('click', () => {
        trackAnswerShown[t.num] = !trackAnswerShown[t.num];
        renderMusic(slide);
      });
    }

    if (editBtn) {
      editBtn.addEventListener('click', () => {
        const input = prompt(`Lim inn Spotify-lenke eller søk etter sang for ${t.label} (f.eks. "Hedwig's Theme Harry Potter"):`, t.spotifyUri || t.spotifyQuery || '');
        if (!input || !input.trim()) return;
        const ans = prompt('Skriv inn fasit (filmnavn):', t.answer || '') ?? '';
        const parsed = parseSpotifyInput(input);
        delete spotifyResolvedUris[t.num];
        saveCustomSpotifyTrack(t.num, { ...parsed, answer: ans.trim() || 'Ukjent fasit' });
        renderMusic(slide);
      });
    }

    if (isSpotify) {
      playBtn.addEventListener('click', async () => {
        try {
          if (!getSpotifyAuth()) {
            setSpotifyStatus('Klikk på «Logg inn med Spotify» øverst først!');
            return;
          }
          if (!spotifyDeviceId || !spotifyPlayer) {
            setSpotifyStatus('Spotify-spilleren kobler seg til — vent et par sekunder og prøv igjen!');
            return;
          }
          // CRITICAL: Unlock browser audio element synchronously on user click
          if (typeof spotifyPlayer.activateElement === 'function') {
            await spotifyPlayer.activateElement();
          }

          if (activeAudio && activeAudio !== 'spotify') {
            activeAudio.pause();
            activeAudio = null;
          }
          if (activeAudio === 'spotify' && activeTrackNum === t.num) {
            if (spotifyIsPlaying) {
              await spotifyPlayer.pause();
              spotifyIsPlaying = false;
              setSpotifyStatus('Pauset');
            } else {
              await spotifyPlayer.resume();
              spotifyIsPlaying = true;
              setSpotifyStatus(`Spiller ${t.label}...`);
            }
            syncAllTrackCards();
            return;
          }

          setSpotifyStatus(`Laster ${t.label} fra Spotify...`);
          const token = await getValidSpotifyToken();
          if (!token) {
            setSpotifyStatus('Økten utløp — logg inn med Spotify på nytt');
            return;
          }
          const uri = await resolveSpotifyTrackUri(t);
          activeAudio = 'spotify';
          activeTrackNum = t.num;
          spotifyCurrentUri = uri;

          const startPlay = () => fetch(`https://api.spotify.com/v1/me/player/play?device_id=${encodeURIComponent(spotifyDeviceId)}`, {
            method: 'PUT',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ uris: [uri], position_ms: 0 }),
          });

          let playRes = await startPlay();
          if (playRes.status === 404) {
            // Transfer playback to browser device first, then retry
            await fetch('https://api.spotify.com/v1/me/player', {
              method: 'PUT',
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ device_ids: [spotifyDeviceId], play: false }),
            });
            await new Promise(r => setTimeout(r, 350));
            playRes = await startPlay();
          }

          if (!playRes.ok) {
            const err = await playRes.text();
            activeAudio = null;
            activeTrackNum = null;
            setSpotifyStatus(`Spotify-feil (${playRes.status}): ${err.slice(0, 140)}`);
            syncAllTrackCards();
            return;
          }

          spotifyIsPlaying = true;
          setSpotifyStatus(`Spiller ${t.label} (Spotify Premium)`);
          if (spotifyPollInterval) clearInterval(spotifyPollInterval);
          spotifyPollInterval = setInterval(async () => {
            if (!spotifyPlayer || !spotifyIsPlaying) return;
            const st = await spotifyPlayer.getCurrentState();
            if (st) {
              spotifyPosMs = st.position || 0;
              spotifyDurMs = st.duration || 0;
              syncAllTrackCards();
            }
          }, 500);
          syncAllTrackCards();
        } catch (err) {
          activeAudio = null;
          activeTrackNum = null;
          setSpotifyStatus(`Feil: ${err?.message || err}`);
          syncAllTrackCards();
        }
      });

      restartBtn.addEventListener('click', () => {
        if (spotifyPlayer && activeAudio === 'spotify' && activeTrackNum === t.num) {
          spotifyPlayer.seek(0);
          spotifyPosMs = 0;
          syncAllTrackCards();
        }
      });

      seek.addEventListener('input', () => {
        if (spotifyPlayer && activeAudio === 'spotify' && activeTrackNum === t.num && spotifyDurMs > 0) {
          const pos = Math.floor((Number(seek.value) / 100) * spotifyDurMs);
          spotifyPlayer.seek(pos);
          spotifyPosMs = pos;
        }
      });
      return;
    }

    if (!trackAudios[t.num]) {
      trackAudios[t.num] = new Audio(t.src);
      trackAudios[t.num].preload = 'metadata';
    }
    const audio = trackAudios[t.num];

    audio.onloadedmetadata = syncAllTrackCards;
    audio.ontimeupdate = syncAllTrackCards;
    audio.onended = () => {
      if (activeTrackNum === t.num) {
        activeAudio = null;
        activeTrackNum = null;
      }
      syncAllTrackCards();
    };

    playBtn.addEventListener('click', () => {
      if (activeAudio === 'spotify') {
        stopSpotify();
      } else if (activeAudio && activeAudio !== audio) {
        activeAudio.pause();
      }
      if (audio.paused) {
        activeAudio = audio;
        activeTrackNum = t.num;
        audio.play().catch(() => {});
      } else {
        audio.pause();
        activeAudio = null;
        activeTrackNum = null;
      }
      syncAllTrackCards();
    });

    restartBtn.addEventListener('click', () => {
      audio.currentTime = 0;
      syncAllTrackCards();
    });

    seek.addEventListener('input', () => {
      if (audio.duration) {
        audio.currentTime = (Number(seek.value) / 100) * audio.duration;
      }
    });
  });

  syncAllTrackCards();
}

// 15. FINALE SLIDE
function renderFinale(slide) {
  stageEl.innerHTML = `
    <div class="slide-container">
      <div class="finale-card">
        <div class="hero-badge">🔥 FINALE</div>
        <div class="finale-bet-box">${slide.betText}</div>

        ${state.finaleStep >= 1 ? `
          <div class="finale-question">${slide.question}</div>
        ` : ''}

        ${state.finaleStep >= 2 ? `
          <div class="finale-answer">${slide.answer}</div>
        ` : ''}

        <div class="controls-row">
          ${state.finaleStep === 0 ? `<button class="btn-gold large" id="showFinaleQBtn">Vis finalespørsmålet</button>` : ''}
          ${state.finaleStep === 1 ? `<button class="btn-gold large" id="showFinaleABtn">Vis fasit 🎉</button>` : ''}
          ${state.finaleStep > 0 ? `<button class="btn-ghost" id="resetFinaleBtn">↺ Start finale på nytt</button>` : ''}
        </div>
      </div>
    </div>
  `;

  const qBtn = document.getElementById('showFinaleQBtn');
  if (qBtn) {
    qBtn.addEventListener('click', () => {
      state.finaleStep = 1;
      saveState();
      renderFinale(slide);
    });
  }

  const aBtn = document.getElementById('showFinaleABtn');
  if (aBtn) {
    aBtn.addEventListener('click', () => {
      state.finaleStep = 2;
      saveState();
      renderFinale(slide);
      launchConfetti();
    });
  }

  const rBtn = document.getElementById('resetFinaleBtn');
  if (rBtn) {
    rBtn.addEventListener('click', () => {
      state.finaleStep = 0;
      saveState();
      renderFinale(slide);
    });
  }
}

// ==================== SCOREBOARD ====================

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderTeams() {
  if (state.teams.length === 0) {
    teamsListEl.innerHTML = `<p style="color:var(--text-muted); font-size:0.9rem; text-align:center; margin-top:20px;">Ingen lag lagt til ennå.</p>`;
    return;
  }
  const sorted = [...state.teams].sort((a, b) => b.score - a.score);
  teamsListEl.innerHTML = sorted.map((t, idx) => `
    <div class="team-row">
      <div class="team-row-top">
        <span class="team-name">${idx === 0 && t.score > 0 ? '👑 ' : ''}${escapeHtml(t.name)}</span>
        <span class="team-score">${t.score}</span>
      </div>
      <div class="team-pts-controls">
        <button class="pts-chip" data-id="${t.id}" data-delta="100">+100</button>
        <button class="pts-chip" data-id="${t.id}" data-delta="200">+200</button>
        <button class="pts-chip" data-id="${t.id}" data-delta="500">+500</button>
        <button class="pts-chip neg" data-id="${t.id}" data-delta="-100">-100</button>
        <button class="pts-chip" data-custom="${t.id}">±</button>
        <button class="team-del-btn" data-del="${t.id}" title="Fjern lag">🗑</button>
      </div>
    </div>
  `).join('');

  teamsListEl.querySelectorAll('[data-delta]').forEach(btn => {
    btn.addEventListener('click', () => {
      const team = state.teams.find(t => t.id === Number(btn.dataset.id));
      if (team) {
        team.score += Number(btn.dataset.delta);
        saveState();
        renderTeams();
      }
    });
  });

  teamsListEl.querySelectorAll('[data-custom]').forEach(btn => {
    btn.addEventListener('click', () => {
      const team = state.teams.find(t => t.id === Number(btn.dataset.custom));
      if (!team) return;
      const val = prompt(`Legg til eller trekk fra poeng for ${team.name} (f.eks. 350 eller -200):`);
      if (val !== null && val.trim() !== '' && !isNaN(Number(val))) {
        team.score += Number(val);
        saveState();
        renderTeams();
      }
    });
  });

  teamsListEl.querySelectorAll('[data-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.teams = state.teams.filter(t => t.id !== Number(btn.dataset.del));
      saveState();
      renderTeams();
    });
  });
}

function addTeam() {
  const name = newTeamInput.value.trim();
  if (!name) return;
  state.teams.push({ id: Date.now(), name, score: 0 });
  newTeamInput.value = '';
  saveState();
  renderTeams();
}

addTeamBtn.addEventListener('click', addTeam);
newTeamInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTeam();
});

function toggleScoreboard(force) {
  const isOpen = force !== undefined ? force : !scoreboardDrawer.classList.contains('open');
  scoreboardDrawer.classList.toggle('open', isOpen);
  scoreboardDrawer.setAttribute('aria-hidden', String(!isOpen));
}

scoreboardToggle.addEventListener('click', () => toggleScoreboard());
closeScoreboardBtn.addEventListener('click', () => toggleScoreboard(false));

// ==================== CONFETTI ====================

function launchConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#f5c542', '#38bdf8', '#22c55e', '#f43f5e', '#ffffff', '#a855f7'];
  const pieces = Array.from({ length: 130 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.4,
    w: 7 + Math.random() * 7,
    h: 10 + Math.random() * 8,
    vx: (Math.random() - 0.5) * 5,
    vy: 3 + Math.random() * 5,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.2,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.vy += 0.06;
      if (p.y < canvas.height + 30) alive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    frame++;
    if (alive && frame < 240) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(tick);
}

// ==================== GLOBAL EVENTS ====================

brandBtn.addEventListener('click', () => goToSlide(0));
prevBtn.addEventListener('click', () => goToSlide(state.currentSlide - 1));
nextBtn.addEventListener('click', () => goToSlide(state.currentSlide + 1));

fullscreenBtn.addEventListener('click', () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  else document.exitFullscreen?.().catch(() => {});
});

resetAllBtn.addEventListener('click', () => {
  if (!confirm('Vil du nullstille hele quizen (Jeopardy-brett, avslørte bilder, kjendiser og poeng)?')) return;
  stopAllMedia();
  timerSecondsLeft = 60;
  state.currentSlide = 0;
  state.jeopardyUsed = {};
  state.revealState = {};
  state.celebRevealed = {};
  state.finaleStep = 0;
  state.teams.forEach(t => { t.score = 0; });
  saveState();
  renderTeams();
  render();
});

document.addEventListener('keydown', e => {
  if (document.activeElement?.tagName === 'INPUT') return;
  if (jeopardyModal.classList.contains('open')) {
    if (e.key === 'Escape') closeJeopardyModal(true);
    return;
  }
  if (e.key === 'ArrowRight') goToSlide(state.currentSlide + 1);
  else if (e.key === 'ArrowLeft') goToSlide(state.currentSlide - 1);
  else if (e.key.toLowerCase() === 'p') toggleScoreboard();
  else if (e.key.toLowerCase() === 'f') fullscreenBtn.click();
});

// ==================== INIT ====================
renderTeams();
render();
handleSpotifyCallback();
