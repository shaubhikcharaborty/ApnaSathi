// ApnaSathi v3 – Advanced Interactive Application Logic

const STORAGE_KEY = 'ApnaSathi_v3_state';

let defaultState = {
  language: 'en',
  seniorMode: false,
  currentView: 'citizen',
  selectedCategory: 'all',
  searchQuery: '',
  maxRadius: 5,
  freeOnly: false,
  neighborhood: 'Salbari, Sukna, Siliguri',
  exactAddress: 'Salbari Sub Post Office Road, Sukna, Siliguri 734009',
  coords: { lat: 26.7842, lng: 88.3614, accuracy: 12 },
  gpsAutoDetected: false,
  mapMode: 'radar', // 'radar' | 'street'
  selectedRadarHelperId: 'h-101',
  radarVisible: true,
  bookings: JSON.parse(JSON.stringify(ApnaSathi_DATA.initialBookings)),
  activeModalBookingId: null,
  medicineSchedules: JSON.parse(JSON.stringify(ApnaSathi_DATA.parentMedicineSchedules)),
  parentCheckIns: JSON.parse(JSON.stringify(ApnaSathi_DATA.parentCheckIns)),
  karmaPoints: 450,
  completedTasks: 28,
  helperOnline: true,
  voiceScenarioIndex: 0
};

let state = loadSavedState();
window.state = state;
let leafletMap = null;
let leafletMarkersLayer = null;

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...defaultState, ...JSON.parse(raw) };
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(defaultState));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function resetDemoState() {
  localStorage.removeItem(STORAGE_KEY);
  state = JSON.parse(JSON.stringify(defaultState));
  window.state = state;
  setLanguage(state.language, false);
  applySeniorMode(state.seniorMode);
  updateLocationUI();
  renderHelpers();
  renderRadarMap();
  renderFamilyDashboard();
  renderHelperLiveApp();
  updateBookingBadges();
  showToast('Demo data reset!');
}

// ---------------------------------------------------------------------------
// 1. LIVE PRECISION CLOCK & DATE IN TOP BAR
// ---------------------------------------------------------------------------
function startLivePrecisionClock() {
  function tick() {
    const now = new Date();
    const locale = (ApnaSathi_I18N[state.language] && ApnaSathi_I18N[state.language].localeCode) || 'en-IN';
    const timeStr = now.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).toUpperCase();

    const dateStr = now.toLocaleDateString(locale, {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });

    const clockEl = document.getElementById('live-clock-time');
    const dateEl = document.getElementById('live-clock-date');
    if (clockEl) clockEl.textContent = timeStr;
    if (dateEl) dateEl.textContent = dateStr;
  }
  tick();
  setInterval(tick, 1000);
}

// ---------------------------------------------------------------------------
// 2. EXACT GPS LOCATION DETECTION + REVERSE GEOCODING
// ---------------------------------------------------------------------------
function detectExactLocation(silent = false) {
  const btnLabel = document.getElementById('gps-detect-label');
  const statusBadge = document.getElementById('gps-status-badge');

  if (!navigator.geolocation) {
    if (!silent) showToast('Geolocation not supported in this browser.');
    return;
  }

  if (btnLabel) btnLabel.textContent = t('detectingGps');

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const lat = parseFloat(pos.coords.latitude.toFixed(5));
      const lng = parseFloat(pos.coords.longitude.toFixed(5));
      const accuracy = Math.round(pos.coords.accuracy || 15);

      state.coords = { lat, lng, accuracy };
      state.gpsAutoDetected = true;

      let resolvedAddress = `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`;
      let shortArea = 'Live GPS Location';

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=${state.language}`
        );
        if (res.ok) {
          const data = await res.json();
          const addr = data.address || {};
          const locality = addr.suburb || addr.neighbourhood || addr.village || addr.town || addr.road || '';
          const city = addr.city || addr.state_district || addr.county || '';
          const pin = addr.postcode || '';
          shortArea = [locality, city].filter(Boolean).join(', ') || 'Live GPS Area';
          resolvedAddress = [locality, city, addr.state, pin].filter(Boolean).join(', ') || data.display_name || resolvedAddress;
        }
      } catch (e) {
        // Coordinate fallback if offline
      }

      state.neighborhood = shortArea;
      state.exactAddress = resolvedAddress;
      saveState();

      if (btnLabel) btnLabel.textContent = t('detectGpsBtn');
      if (statusBadge) statusBadge.textContent = `${t('gpsDetectedTag')} (±${accuracy}m)`;

      updateLocationUI();
      renderHelpers();
      if (state.mapMode === 'street') initOrUpdateLeafletMap();
      if (!silent) showToast(`GPS Locked: ${resolvedAddress}`);
    },
    () => {
      if (btnLabel) btnLabel.textContent = t('detectGpsBtn');
      if (!silent) showToast('Location permission denied — using preset coordinates.');
    },
    { enableHighAccuracy: true, timeout: 9000, maximumAge: 0 }
  );
}

function updateLocationUI() {
  const addrEl = document.getElementById('exact-location-text');
  const coordsEl = document.getElementById('exact-coords-text');
  const sosCoords = document.getElementById('sos-gps-coords');
  const sosAddr = document.getElementById('sos-gps-address');
  const selectEl = document.getElementById('neighborhood-select');

  if (addrEl) addrEl.textContent = state.exactAddress;
  if (coordsEl) {
    coordsEl.textContent = `${state.coords.lat.toFixed(4)}° N, ${state.coords.lng.toFixed(4)}° E (±${state.coords.accuracy}m)`;
  }
  if (sosCoords) {
    sosCoords.textContent = `${state.coords.lat.toFixed(4)}° N, ${state.coords.lng.toFixed(4)}° E`;
  }
  if (sosAddr) {
    sosAddr.textContent = `${state.exactAddress} • Nearest ICU: Neotia Getwel (1.2 km)`;
  }
  if (selectEl && ApnaSathi_DATA.presets[state.neighborhood]) {
    selectEl.value = state.neighborhood;
  }
}

function changeNeighborhood(val) {
  state.neighborhood = val;
  state.gpsAutoDetected = false;
  const preset = ApnaSathi_DATA.presets[val];
  if (preset) {
    state.coords = { lat: preset.lat, lng: preset.lng, accuracy: 10 };
    state.exactAddress = `${val} - ${preset.pin}`;
  }
  saveState();
  updateLocationUI();
  renderHelpers();
  if (state.mapMode === 'street') initOrUpdateLeafletMap();
  showToast(`Radar & GPS centered on ${val}`);
}

// ---------------------------------------------------------------------------
// 3. 4-LANGUAGE SWITCHER + SENIOR ACCESSIBILITY MODE + TTS READ ALOUD
// ---------------------------------------------------------------------------
function setLanguage(lang, notify = true) {
  if (!ApnaSathi_I18N[lang]) lang = 'en';
  state.language = lang;
  saveState();

  applyLanguageToDOM(lang);
  updateLocationUI();
  renderHelpers();
  renderRadarMap();
  renderFamilyDashboard();
  renderHelperLiveApp();
  updateBookingBadges();

  if (notify) {
    const names = { en: 'English', hi: 'हिन्दी (Hindi)', ur: 'اردو (Urdu)', bn: 'বাংলা (Bengali)' };
    showToast(`Language switched to ${names[lang]}`);
  }
  if (window.lucide) lucide.createIcons();
}

function toggleSeniorMode() {
  state.seniorMode = !state.seniorMode;
  saveState();
  applySeniorMode(state.seniorMode);
  showToast(state.seniorMode ? 'Senior Large-Text Mode ON' : 'Standard Text Mode');
}

function applySeniorMode(enabled) {
  document.documentElement.classList.toggle('senior-mode', enabled);
  const btn = document.getElementById('senior-mode-btn');
  if (btn) {
    btn.classList.toggle('bg-teal-600', enabled);
    btn.classList.toggle('text-white', enabled);
    btn.classList.toggle('bg-white', !enabled);
    btn.classList.toggle('text-slate-800', !enabled);
  }
}

function speakTextAloud(text) {
  if (!('speechSynthesis' in window)) {
    showToast('Audio voice readout not supported in this browser.');
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = (ApnaSathi_I18N[state.language] && ApnaSathi_I18N[state.language].speechLang) || 'en-IN';
  window.speechSynthesis.speak(utter);
  showToast('Reading safety guidance aloud...');
}

// ---------------------------------------------------------------------------
// 4. AI SMART TRIAGE & FIRST-AID ADVISOR
// ---------------------------------------------------------------------------
function runSmartTriage(customPrompt = null) {
  const input = document.getElementById('triage-input');
  const box = document.getElementById('triage-result-box');
  const query = (customPrompt || (input ? input.value : '')).trim();
  if (!query || !box) return;
  if (input && customPrompt) input.value = customPrompt;

  const q = query.toLowerCase();
  let urgency = 'URGENT • PRIORITY MATCH';
  let badgeClass = 'bg-amber-500 text-white';
  let steps = [
    'Keep your phone line free and verify helper Govt-ID badge before opening the door.',
    'Share live Doorstep OTP tracking card with a trusted family member.'
  ];
  let matchedHelperId = 'h-101';

  if (q.includes('bp') || q.includes('chest') || q.includes('unconscious') || q.includes('accident') || q.includes('emergency') || q.includes('blood')) {
    urgency = 'CRITICAL MEDICAL • INSTANT RESPONSE';
    badgeClass = 'bg-red-600 text-white';
    steps = [
      'Make the person sit or lie down comfortably; loosen tight clothing.',
      'Do NOT give food or unprescribed pills if dizzy or breathless.',
      'Dispatch nearest 24/7 Cardiac Hospital / Retired Nurse immediately below.'
    ];
    matchedHelperId = q.includes('chest') || q.includes('accident') ? 'h-201' : 'h-102';
  } else if (q.includes('spark') || q.includes('fan') || q.includes('pankha') || q.includes('wire') || q.includes('short') || q.includes('leak') || q.includes('pipe')) {
    urgency = 'HOME SAFETY • VERIFIED PRO';
    badgeClass = 'bg-teal-600 text-white';
    steps = [
      'Switch off the main MCB / water valve immediately to prevent hazard.',
      'Keep children and elders away from the affected switchboard or wet floor.'
    ];
    matchedHelperId = (q.includes('leak') || q.includes('pipe') || q.includes('tap')) ? 'h-302' : 'h-301';
  } else if (q.includes('math') || q.includes('exam') || q.includes('study') || q.includes('english') || q.includes('tutor')) {
    urgency = 'ACADEMIC / DIGITAL MENTOR';
    badgeClass = 'bg-teal-600 text-white';
    steps = [
      'Prepare chapter syllabus or topic list for a focused 1-on-1 session.',
      'Choose home visit or online screen-share mode.'
    ];
    matchedHelperId = 'h-401';
  }

  const helper = ApnaSathi_DATA.helpers.find(h => h.id === matchedHelperId) || ApnaSathi_DATA.helpers[0];
  const roleStr = getLocalizedField(helper.role, state.language);
  const priceStr = getLocalizedField(helper.priceText, state.language);
  const spokenSummary = steps.join(' ');

  box.classList.remove('hidden');
  box.innerHTML = `
    <div class="rounded-2xl bg-teal-50/90 border-2 border-teal-400 p-4 space-y-3 animate-modalIn">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="px-3 py-1 rounded-full ${badgeClass} text-xs font-extrabold">${urgency}</span>
        <div class="flex items-center gap-2">
          <button onclick="speakTextAloud('${spokenSummary.replace(/'/g, '')}')" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-teal-300 text-teal-900 text-xs font-extrabold cursor-pointer">
            <i data-lucide="volume-2" class="w-3.5 h-3.5 text-teal-600"></i>
            <span>${t('readAloudBtn')}</span>
          </button>
          <span class="text-xs font-extrabold text-teal-900">AI Match: ${helper.name} (${helper.distanceText})</span>
        </div>
      </div>
      <ul class="text-xs font-semibold text-slate-700 space-y-1 list-disc pl-5">
        ${steps.map(s => `<li>${s}</li>`).join('')}
      </ul>
      <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-teal-200">
        <div>
          <p class="text-sm font-extrabold text-slate-900">${helper.name} • <span class="text-teal-700">${priceStr}</span></p>
          <p class="text-xs text-slate-600">${roleStr}</p>
        </div>
        <button onclick="openBookingModal('${helper.id}', 'AI Triage: ${query.replace(/'/g, '')}')" class="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold shadow-xs cursor-pointer">
          ${t('bookBtn')} →
        </button>
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons();
}

// ---------------------------------------------------------------------------
// 5. VIEW SWITCHER & MULTILINGUAL VOICE AI
// ---------------------------------------------------------------------------
function switchView(viewName) {
  state.currentView = viewName;
  ['citizen', 'family', 'helperapp', 'partner'].forEach(v => {
    const section = document.getElementById(`view-${v}`);
    const navBtn = document.getElementById(`nav-${v}`);
    if (section) section.classList.toggle('hidden', v !== viewName);
    if (navBtn) navBtn.classList.toggle('active', v === viewName);
  });
  if (viewName === 'helperapp') renderHelperLiveApp();
  if (viewName === 'family') renderFamilyDashboard();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (window.lucide) lucide.createIcons();
}

const LOCALIZED_SCENARIOS = {
  en: [
    { phrase: "I need blood pressure medicines delivered urgently", category: "senior", query: "blood pressure", badge: "URGENT • 100% FREE VOLUNTEER" },
    { phrase: "Ceiling fan not working, send a verified electrician", category: "maintenance", query: "electrician", badge: "HOME REPAIR • ₹149" },
    { phrase: "Nearest 24/7 hospital and cardiac ambulance", category: "emergency", query: "hospital", badge: "24/7 EMERGENCY • 1.2 KM" },
    { phrase: "Need a Class 10 Maths tutor nearby", category: "tutors", query: "maths", badge: "LOCAL TUTOR • ₹299/HR" }
  ],
  hi: [
    { phrase: "मुझे तुरंत ब्लड प्रेशर की दवाई मंगवानी है", category: "senior", query: "blood pressure", badge: "तत्काल • 100% मुफ़्त वॉलंटियर" },
    { phrase: "पंखा खराब है, एक सत्यापित इलेक्ट्रीशियन भेजें", category: "maintenance", query: "electrician", badge: "घरेलू मरम्मत • ₹149" },
    { phrase: "सबसे नज़दीकी 24/7 अस्पताल और एम्बुलेंस", category: "emergency", query: "hospital", badge: "24/7 इमरजेंसी • 1.2 किमी" },
    { phrase: "कक्षा 10 गणित के लिए नज़दीकी ट्यूटर चाहिए", category: "tutors", query: "maths", badge: "लोकल ट्यूटर • ₹299/घंटा" }
  ],
  ur: [
    { phrase: "مجھے فوری طور پر بلڈ پریشر کی دوا منگوانی ہے", category: "senior", query: "blood pressure", badge: "فوری • 100% مفت رضاکار" },
    { phrase: "پنکھا خراب ہے، تصدیق شدہ الیکٹریشن بھیجیں", category: "maintenance", query: "electrician", badge: "گھریلو مرمت • ₹149" },
    { phrase: "قریب ترین 24/7 ہسپتال اور ایمبولینس", category: "emergency", query: "hospital", badge: "24/7 ایمرجنسی • 1.2 کلومیٹر" },
    { phrase: "دسویں جماعت کے ریاضی کے لیے ٹیوٹر چاہیے", category: "tutors", query: "maths", badge: "مقامی ٹیوٹر • ₹299/گھنٹہ" }
  ],
  bn: [
    { phrase: "আমার জরুরি ভিত্তিতে রক্তচাপের ওষুধ প্রয়োজন", category: "senior", query: "blood pressure", badge: "জরুরি • ১০০% ফ্রি স্বেচ্ছাসেবক" },
    { phrase: "সিলিং ফ্যান খারাপ, একজন যাচাইকৃত ইলেকট্রিশিয়ান পাঠান", category: "maintenance", query: "electrician", badge: "মেরামত • ₹১৪৯" },
    { phrase: "নিকটতম ২৪/৭ হাসপাতাল ও অ্যাম্বুলেন্স", category: "emergency", query: "hospital", badge: "২৪/৭ জরুরি • ১.২ কিমি" },
    { phrase: "দশম শ্রেণীর গণিতের জন্য কাছাকাছি শিক্ষক চাই", category: "tutors", query: "maths", badge: "স্থানীয় শিক্ষক • ₹২৯৯/ঘণ্টা" }
  ]
};

function triggerPresetScenario(idx) {
  const list = LOCALIZED_SCENARIOS[state.language] || LOCALIZED_SCENARIOS.en;
  const s = list[idx % list.length];
  simulateVoiceCommand(s.phrase, s.category, s.query, s.badge);
}

function startLiveOrSimulatedVoice() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    try {
      const recognition = new SpeechRecognition();
      recognition.lang = (ApnaSathi_I18N[state.language] && ApnaSathi_I18N[state.language].speechLang) || 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      setVoiceListeningUI(true, t('listeningLabel'));
      let gotResult = false;
      recognition.onresult = (event) => {
        gotResult = true;
        const spoken = event.results[0][0].transcript;
        parseAndApplySpokenText(spoken);
      };
      recognition.onerror = () => { if (!gotResult) triggerNextVoiceScenario(); };
      recognition.onend = () => { if (!gotResult) triggerNextVoiceScenario(); };
      recognition.start();
      return;
    } catch (e) {}
  }
  triggerNextVoiceScenario();
}

function triggerNextVoiceScenario() {
  const idx = state.voiceScenarioIndex++;
  triggerPresetScenario(idx);
}

function parseAndApplySpokenText(spoken) {
  const lower = spoken.toLowerCase();
  let cat = 'all';
  let query = '';
  let badge = 'AI MATCHED • VERIFIED HELPERS';

  if (lower.includes('medicine') || lower.includes('dawai') || lower.includes('bp') || lower.includes('दवाई') || lower.includes('ওষুধ') || lower.includes('دوا')) {
    cat = 'senior';
    query = 'blood pressure';
    badge = 'SENIOR CARE • 100% FREE';
  } else if (lower.includes('electrician') || lower.includes('fan') || lower.includes('pankha') || lower.includes('पंखा') || lower.includes('পাখা') || lower.includes('پنکھا')) {
    cat = 'maintenance';
    query = 'electrician';
    badge = 'HOME MAINTENANCE • ₹149';
  } else if (lower.includes('hospital') || lower.includes('ambulance') || lower.includes('अस्पताल') || lower.includes('হাসপাতাল') || lower.includes('ہسپتال')) {
    cat = 'emergency';
    query = 'hospital';
    badge = '24/7 EMERGENCY • FREE';
  } else if (lower.includes('tutor') || lower.includes('maths') || lower.includes('गणित') || lower.includes('গণিত') || lower.includes('ریاضی')) {
    cat = 'tutors';
    query = 'maths';
    badge = 'LOCAL TUTORS • ₹299/HR';
  }
  simulateVoiceCommand(spoken, cat, query, badge);
}

function setVoiceListeningUI(isListening, labelText) {
  const ring1 = document.getElementById('mic-pulse-ring-1');
  const ring2 = document.getElementById('mic-pulse-ring-2');
  const equalizer = document.getElementById('voice-equalizer');
  const statusLabel = document.getElementById('voice-status-label');
  const statusDot = document.getElementById('voice-status-dot');
  const transcriptBox = document.getElementById('voice-transcript-box');

  if (isListening) {
    ring1.classList.add('mic-listening');
    ring2.classList.add('mic-listening');
    equalizer.classList.remove('hidden');
    equalizer.classList.add('flex');
    statusDot.classList.add('animate-ping');
    transcriptBox.classList.add('ring-4', 'ring-teal-300');
  } else {
    ring1.classList.remove('mic-listening');
    ring2.classList.remove('mic-listening');
    equalizer.classList.add('hidden');
    equalizer.classList.remove('flex');
    statusDot.classList.remove('animate-ping');
    transcriptBox.classList.remove('ring-4', 'ring-teal-300');
  }
  if (statusLabel) statusLabel.textContent = labelText;
}

function simulateVoiceCommand(phrase, category, query, intentBadge = 'AI MATCHED') {
  const transcriptText = document.getElementById('voice-transcript-text');
  const intentPill = document.getElementById('ai-intent-pill');

  setVoiceListeningUI(true, t('listeningLabel'));
  transcriptText.innerHTML = `"${phrase}..."`;
  if (intentPill) intentPill.classList.add('hidden');

  setTimeout(() => {
    setVoiceListeningUI(false, t('voiceStatusReady'));
    transcriptText.innerHTML = `"${phrase}"`;
    if (intentPill) {
      intentPill.classList.remove('hidden');
      intentPill.classList.add('flex');
      intentPill.innerHTML = `
        <span class="px-2.5 py-0.5 rounded-full bg-teal-600 text-white font-extrabold">${intentBadge}</span>
        <span class="text-slate-600 font-bold">📍 ${state.neighborhood} (${state.maxRadius} km)</span>
      `;
    }
    state.selectedCategory = category;
    state.searchQuery = query;
    const searchInput = document.getElementById('helper-search-input');
    if (searchInput) searchInput.value = query;
    updateCategoryCardStyles();
    renderHelpers();
    renderRadarMap();
  }, 900);
}

// ---------------------------------------------------------------------------
// 6. DUAL MODE RADAR + LIVE LEAFLET STREET MAP
// ---------------------------------------------------------------------------
function setMapMode(mode) {
  state.mapMode = mode;
  const radarCanvas = document.getElementById('tactical-radar-canvas');
  const streetCanvas = document.getElementById('leaflet-live-map');
  const radarBtn = document.getElementById('btn-mode-radar');
  const streetBtn = document.getElementById('btn-mode-street');

  if (radarCanvas) radarCanvas.classList.toggle('hidden', mode !== 'radar');
  if (streetCanvas) streetCanvas.classList.toggle('hidden', mode !== 'street');

  if (radarBtn && streetBtn) {
    radarBtn.className = mode === 'radar'
      ? 'px-3 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-extrabold cursor-pointer'
      : 'px-3 py-1.5 rounded-lg bg-white text-slate-700 border border-teal-300 text-xs font-extrabold cursor-pointer';
    streetBtn.className = mode === 'street'
      ? 'px-3 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-extrabold cursor-pointer'
      : 'px-3 py-1.5 rounded-lg bg-white text-slate-700 border border-teal-300 text-xs font-extrabold cursor-pointer';
  }

  if (mode === 'street') {
    setTimeout(() => initOrUpdateLeafletMap(), 60);
  }
}

function initOrUpdateLeafletMap() {
  const mapEl = document.getElementById('leaflet-live-map');
  if (!mapEl || !window.L) return;

  const { lat, lng } = state.coords;
  if (!leafletMap) {
    leafletMap = L.map('leaflet-live-map').setView([lat, lng], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(leafletMap);
    leafletMarkersLayer = L.layerGroup().addTo(leafletMap);
  } else {
    leafletMap.invalidateSize();
    leafletMap.setView([lat, lng], 14);
  }

  leafletMarkersLayer.clearLayers();

  L.circleMarker([lat, lng], {
    radius: 10,
    fillColor: '#65a30d',
    color: '#ffffff',
    weight: 3,
    fillOpacity: 1
  }).addTo(leafletMarkersLayer).bindPopup(`<strong>YOU</strong><br>${state.exactAddress}`);

  L.circle([lat, lng], {
    radius: 1500,
    color: '#65a30d',
    fillColor: '#84cc16',
    fillOpacity: 0.08
  }).addTo(leafletMarkersLayer);

  getFilteredHelpers().forEach(h => {
    const hLat = lat + (h.latOffset || 0.003);
    const hLng = lng + (h.lngOffset || 0.003);
    const color = h.category === 'emergency' ? '#dc2626' : (h.isFree ? '#65a30d' : '#d97706');
    const roleStr = getLocalizedField(h.role, state.language);
    const priceStr = getLocalizedField(h.priceText, state.language);

    L.circleMarker([hLat, hLng], {
      radius: 8,
      fillColor: color,
      color: '#ffffff',
      weight: 2,
      fillOpacity: 0.95
    }).addTo(leafletMarkersLayer).bindPopup(`
      <div style="min-width:160px">
        <strong>${h.name}</strong><br>
        <small>${roleStr}</small><br>
        <span style="color:#4d7c0f;font-weight:700">${priceStr} • ${h.distanceText}</span><br>
        <button onclick="openBookingModal('${h.id}')" style="margin-top:6px;padding:4px 10px;background:#65a30d;color:#fff;border:none;border-radius:6px;font-weight:700;cursor:pointer">
          ${t('bookBtn')}
        </button>
      </div>
    `);
  });
}

function toggleRadarMap() {
  state.radarVisible = !state.radarVisible;
  const container = document.getElementById('radar-map-container');
  const btn = document.getElementById('radar-toggle-btn');
  if (container) container.classList.toggle('hidden', !state.radarVisible);
  if (btn) btn.textContent = state.radarVisible ? t('hideRadarBtn') : t('showRadarBtn');
}

function selectRadarPin(helperId) {
  state.selectedRadarHelperId = helperId;
  renderRadarMap();
}

function renderRadarMap() {
  const pinsLayer = document.getElementById('radar-pins-layer');
  const previewBox = document.getElementById('radar-selected-preview');
  if (!pinsLayer || !previewBox) return;

  const visibleHelpers = getFilteredHelpers();
  pinsLayer.innerHTML = visibleHelpers.map(h => {
    const isSelected = h.id === state.selectedRadarHelperId;
    const pinColor = h.category === 'emergency'
      ? 'bg-red-600 ring-red-300'
      : (h.isFree ? 'bg-teal-600 ring-teal-300' : 'bg-amber-500 ring-amber-300');

    return `
      <button
        onclick="selectRadarPin('${h.id}')"
        style="left: ${h.radarX}%; top: ${h.radarY}%;"
        title="${h.name} (${h.distanceText})"
        class="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none z-20"
      >
        <span class="flex items-center justify-center w-8 h-8 rounded-full ${pinColor} text-white text-[10px] font-black shadow-md border-2 border-white transition-transform ${isSelected ? 'scale-125 ring-4' : 'hover:scale-110'}">
          ${h.initials}
        </span>
        <span class="hidden sm:block mt-0.5 px-1.5 py-0.5 rounded bg-white/95 border border-slate-200 text-[9px] font-extrabold text-slate-800 whitespace-nowrap shadow-xs">
          ${h.distanceText}
        </span>
      </button>
    `;
  }).join('');

  const selected = ApnaSathi_DATA.helpers.find(h => h.id === state.selectedRadarHelperId) || visibleHelpers[0] || ApnaSathi_DATA.helpers[0];
  const isEmerg = selected.category === 'emergency';
  const roleStr = getLocalizedField(selected.role, state.language);
  const priceStr = getLocalizedField(selected.priceText, state.language);
  const bioStr = getLocalizedField(selected.bio, state.language);

  previewBox.innerHTML = `
    <div class="flex items-center justify-between">
      <span class="text-xs font-extrabold uppercase tracking-wider text-teal-800">${t('selectedBeaconLabel')}</span>
      <span class="px-2.5 py-0.5 rounded-full bg-white border border-teal-300 text-xs font-extrabold text-slate-800">${selected.distanceText}</span>
    </div>
    <div>
      <h3 class="text-lg font-extrabold text-slate-900">${selected.name}</h3>
      <p class="text-xs font-bold text-slate-600">${roleStr}</p>
    </div>
    <div class="flex flex-wrap gap-2 text-xs">
      <span class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-extrabold">✓ ${t('verifiedBadge')}</span>
      <span class="px-2.5 py-1 rounded-lg bg-white border border-teal-300 text-teal-900 font-extrabold">${priceStr}</span>
      <span class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 font-bold">★ ${selected.rating}</span>
    </div>
    <p class="text-xs text-slate-600 leading-relaxed">${bioStr}</p>
    <button onclick="openBookingModal('${selected.id}')" class="w-full py-3 rounded-xl ${isEmerg ? 'bg-red-600 hover:bg-red-700' : 'bg-teal-600 hover:bg-teal-700'} text-white font-extrabold text-xs shadow-sm cursor-pointer transition-all">
      ${isEmerg ? t('dispatchBtn') : t('bookBtn')}
    </button>
  `;
}

// ---------------------------------------------------------------------------
// 7. FILTERING & RENDERING LOCALIZED HELPER CARDS
// ---------------------------------------------------------------------------
function getFilteredHelpers() {
  return ApnaSathi_DATA.helpers.filter(item => {
    const matchCat = state.selectedCategory === 'all' || item.category === state.selectedCategory;
    const matchRadius = item.distanceKm <= state.maxRadius;
    const matchFree = !state.freeOnly || item.isFree;

    const q = state.searchQuery.toLowerCase();
    const roleAll = JSON.stringify(item.role).toLowerCase();
    const bioAll = JSON.stringify(item.bio).toLowerCase();
    const matchQuery = !q ||
      item.name.toLowerCase().includes(q) ||
      roleAll.includes(q) ||
      bioAll.includes(q) ||
      item.tags.some(tg => tg.toLowerCase().includes(q));

    return matchCat && matchRadius && matchFree && matchQuery;
  });
}

function selectCategory(cat) {
  state.selectedCategory = cat;
  state.searchQuery = '';
  const searchInput = document.getElementById('helper-search-input');
  if (searchInput) searchInput.value = '';
  updateCategoryCardStyles();
  renderHelpers();
  renderRadarMap();
  if (state.mapMode === 'street') initOrUpdateLeafletMap();
}

function updateCategoryCardStyles() {
  ['senior', 'emergency', 'maintenance', 'tutors'].forEach(c => {
    const card = document.getElementById(`cat-card-${c}`);
    if (card) card.classList.toggle('selected', state.selectedCategory === c);
  });
}

function handleSearchInput(val) {
  state.searchQuery = val.trim().toLowerCase();
  renderHelpers();
  renderRadarMap();
}

function handleRadiusChange(val) {
  state.maxRadius = parseFloat(val);
  renderHelpers();
  renderRadarMap();
}

function toggleFreeOnly(checked) {
  state.freeOnly = checked;
  renderHelpers();
  renderRadarMap();
}

function resetFilters() {
  state.selectedCategory = 'all';
  state.searchQuery = '';
  state.maxRadius = 5;
  state.freeOnly = false;
  const searchInput = document.getElementById('helper-search-input');
  const radiusSelect = document.getElementById('radius-filter');
  const freeToggle = document.getElementById('free-only-toggle');
  const intentPill = document.getElementById('ai-intent-pill');

  if (searchInput) searchInput.value = '';
  if (radiusSelect) radiusSelect.value = '5';
  if (freeToggle) freeToggle.checked = false;
  if (intentPill) intentPill.classList.add('hidden');

  updateCategoryCardStyles();
  renderHelpers();
  renderRadarMap();
}

function renderHelpers() {
  const grid = document.getElementById('helpers-grid');
  const countBadge = document.getElementById('results-count-badge');
  const subheading = document.getElementById('results-subheading');
  if (!grid) return;

  const filtered = getFilteredHelpers();
  if (countBadge) countBadge.textContent = `${filtered.length} ${t('availableNowSuffix')}`;
  if (subheading) subheading.textContent = `📍 ${state.exactAddress} • ${state.maxRadius} km`;

  grid.innerHTML = filtered.map(helper => {
    const isEmergency = helper.category === 'emergency';
    const priceBadgeClass = helper.isFree
      ? 'bg-teal-100 text-teal-900 border-teal-300'
      : 'bg-amber-100 text-amber-900 border-amber-300';
    const avatarBg = isEmergency
      ? 'bg-red-600 text-white'
      : 'bg-gradient-to-br from-teal-500 to-teal-700 text-white';

    const roleStr = getLocalizedField(helper.role, state.language);
    const bioStr = getLocalizedField(helper.bio, state.language);
    const priceStr = getLocalizedField(helper.priceText, state.language);
    const priceSubStr = getLocalizedField(helper.priceSubtext, state.language);

    return `
      <article class="group rounded-3xl bg-white border-2 border-teal-200 hover:border-teal-500 p-6 shadow-xs hover:shadow-xl hover:shadow-teal-500/10 transition-all flex flex-col justify-between space-y-5">
        <div class="space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3.5">
              <div class="relative w-14 h-14 rounded-2xl ${avatarBg} flex items-center justify-center text-lg font-extrabold shrink-0 shadow-sm">
                ${helper.initials}
                <span class="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-teal-400 border-2 border-white"></span>
              </div>
              <div>
                <div class="flex items-center gap-1.5 flex-wrap">
                  <h3 class="text-lg font-extrabold text-slate-900 leading-snug">${helper.name}</h3>
                  ${helper.isPro ? `<span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-extrabold uppercase">Pro</span>` : ''}
                </div>
                <p class="text-xs font-bold text-slate-500 mt-0.5">${roleStr}</p>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-300 text-xs font-extrabold">
              <i data-lucide="badge-check" class="w-3.5 h-3.5 text-emerald-600"></i>
              ${t('verifiedBadge')}
            </span>
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50 text-teal-900 border border-teal-200 text-xs font-bold">
              <i data-lucide="navigation" class="w-3.5 h-3.5 text-teal-600"></i>
              ${helper.distanceText}
            </span>
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold">
              <i data-lucide="star" class="w-3.5 h-3.5 text-amber-500 fill-amber-500"></i>
              ${helper.rating} (${helper.reviews})
            </span>
          </div>

          <p class="text-sm text-slate-600 leading-relaxed">${bioStr}</p>
        </div>

        <div class="pt-4 border-t border-slate-100 space-y-3">
          <div class="flex items-center justify-between">
            <div>
              <span class="inline-block px-3 py-1 rounded-xl border ${priceBadgeClass} text-sm font-extrabold">${priceStr}</span>
              <p class="text-[11px] font-semibold text-slate-500 mt-1">${priceSubStr}</p>
            </div>
            <div class="text-right">
              <span class="text-xs font-extrabold text-teal-700 flex items-center justify-end gap-1">
                <i data-lucide="clock" class="w-3.5 h-3.5"></i>
                ${helper.responseTime}
              </span>
              <span class="text-[11px] text-slate-400 font-medium">${helper.verifiedId}</span>
            </div>
          </div>

          <button onclick="openBookingModal('${helper.id}')" class="w-full py-3.5 px-4 rounded-2xl ${isEmergency ? 'bg-red-600 hover:bg-red-700 shadow-red-600/20' : 'bg-teal-600 hover:bg-teal-700 shadow-teal-600/20'} text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer">
            <i data-lucide="${isEmergency ? 'siren' : 'shield-check'}" class="w-4 h-4"></i>
            <span>${isEmergency ? t('dispatchBtn') : t('bookBtn')}</span>
          </button>
        </div>
      </article>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

// ---------------------------------------------------------------------------
// 8. BOOKING MODAL, 3-LAYER OTP VERIFICATION, FAMILY PROXY, HELPER APP & SOS
// ---------------------------------------------------------------------------
function generateRandomOTP() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

function getActiveModalBooking() {
  return state.bookings.find(b => b.bookingId === state.activeModalBookingId) || state.bookings[0];
}

function openBookingModal(helperId, customNote = '') {
  const helper = ApnaSathi_DATA.helpers.find(h => h.id === helperId) || ApnaSathi_DATA.helpers[0];
  const newBooking = {
    bookingId: 'HH-' + Math.floor(1000 + Math.random() * 9000),
    helperId: helper.id,
    helperName: helper.name,
    helperRole: getLocalizedField(helper.role, state.language),
    categoryLabel: getLocalizedField(helper.categoryLabel, state.language),
    verifiedId: helper.verifiedId,
    distanceText: helper.distanceText,
    priceText: getLocalizedField(helper.priceText, state.language),
    isFree: helper.isFree,
    otp: generateRandomOTP(),
    otpVerified: false,
    step: 1,
    familyShared: true,
    note: customNote || 'Verified local assistance requested',
    messages: [
      { sender: 'helper', text: `Namaste! ${helper.name} (${helper.distanceText}) here. Request accepted & en route.` }
    ],
    createdAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  };

  state.bookings.unshift(newBooking);
  state.activeModalBookingId = newBooking.bookingId;
  saveState();
  updateBookingBadges();
  renderHelperLiveApp();
  renderBookingModalContent();

  const modal = document.getElementById('booking-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  if (window.lucide) lucide.createIcons();
}

function closeBookingModal() {
  const modal = document.getElementById('booking-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function advanceTrackingStep() {
  const b = getActiveModalBooking();
  if (!b) return;
  if (b.step < 3) {
    b.step += 1;
    saveState();
    renderBookingModalContent();
    renderHelperLiveApp();
    if (window.lucide) lucide.createIcons();
  }
}

function verifyDoorstepOTPNow() {
  const b = getActiveModalBooking();
  if (!b || b.otpVerified) return;
  b.step = 3;
  b.otpVerified = true;
  state.karmaPoints += 100;
  state.completedTasks += 1;
  b.messages.push({ sender: 'system', text: `✓ Doorstep OTP #${b.otp} Verified! Service safely closed.` });
  saveState();
  renderBookingModalContent();
  renderHelperLiveApp();
  if (window.lucide) lucide.createIcons();
  showToast('Doorstep OTP Verified! +100 Karma Credits awarded.');
}

function sendSafeChatMessage(preset = null) {
  const b = getActiveModalBooking();
  if (!b) return;
  const input = document.getElementById('safe-chat-input');
  const text = preset || (input ? input.value.trim() : '');
  if (!text) return;
  b.messages.push({ sender: 'user', text });
  if (input) input.value = '';
  saveState();
  renderBookingModalContent();
  if (window.lucide) lucide.createIcons();
}

function renderBookingModalContent() {
  const b = getActiveModalBooking();
  if (!b) return;
  const body = document.getElementById('booking-modal-body');
  const digits = b.otp.split('');
  const progressWidth = b.step === 1 ? '20%' : (b.step === 2 ? '60%' : '100%');

  body.innerHTML = `
    <div class="rounded-2xl bg-teal-50 border border-teal-300 p-4 flex items-center justify-between gap-3">
      <div>
        <span class="text-xs font-extrabold text-teal-800">#${b.bookingId} • ${t('verifiedBadge')}</span>
        <h4 class="text-lg font-extrabold text-slate-900">${b.helperName}</h4>
        <p class="text-xs text-slate-600">${b.helperRole}</p>
        <p class="text-[11px] font-bold text-teal-800 mt-1">📍 ${state.exactAddress}</p>
      </div>
      <span class="px-3.5 py-1.5 rounded-xl ${b.isFree ? 'bg-teal-600 text-white' : 'bg-amber-100 text-amber-950'} text-base font-extrabold">${b.priceText}</span>
    </div>

    <div class="rounded-2xl bg-white border-2 border-slate-200 p-4 space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-xs font-extrabold uppercase text-slate-700">${t('bookingStageLabel')} (${b.step}/3)</span>
        <button onclick="advanceTrackingStep()" class="px-3 py-1.5 rounded-xl bg-teal-100 hover:bg-teal-200 text-teal-900 text-xs font-extrabold cursor-pointer">
          ${b.step < 3 ? t('bookingNextStageBtn') : t('bookingAtDoorBtn')}
        </button>
      </div>
      <div class="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <div class="h-full bg-teal-500 rounded-full transition-all duration-500" style="width: ${progressWidth}"></div>
      </div>
    </div>

    <div class="rounded-2xl ${b.otpVerified ? 'bg-emerald-50 border-emerald-400' : 'bg-amber-50 border-amber-300'} border-2 p-4 space-y-3 text-center">
      <p class="text-xs font-extrabold uppercase text-amber-900">${t('bookingOtpTitle')}</p>
      <div class="flex items-center justify-center gap-3">
        ${digits.map(d => `<span class="w-12 h-14 rounded-2xl bg-white border-2 border-teal-500 text-2xl font-black flex items-center justify-center">${d}</span>`).join('')}
      </div>
      <p class="text-xs font-bold text-amber-900">${t('bookingOtpWarn')}</p>
      ${!b.otpVerified ? `<button onclick="verifyDoorstepOTPNow()" class="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-extrabold cursor-pointer">${t('bookingVerifyOtpBtn')}</button>` : `<p class="text-xs font-extrabold text-emerald-800">${t('bookingOtpDone')}</p>`}
    </div>

    <div class="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
      <p class="text-xs font-extrabold text-slate-700">${t('bookingChatTitle')}</p>
      <div class="space-y-1.5 max-h-24 overflow-y-auto">
        ${(b.messages || []).map(m => `<div class="text-xs px-3 py-1.5 rounded-xl ${m.sender === 'user' ? 'bg-teal-600 text-white ml-8 text-right' : 'bg-white border border-slate-200 mr-8'}">${m.text}</div>`).join('')}
      </div>
      <div class="flex gap-2">
        <input id="safe-chat-input" type="text" placeholder="${t('bookingChatPlaceholder')}" onkeydown="if(event.key==='Enter') sendSafeChatMessage()" class="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-semibold" />
        <button onclick="sendSafeChatMessage()" class="px-3.5 py-2 rounded-xl bg-teal-600 text-white text-xs font-extrabold cursor-pointer">${t('bookingSendBtn')}</button>
      </div>
    </div>
  `;
}

function renderFamilyDashboard() {
  const medContainer = document.getElementById('medicine-schedules-list');
  const checkInContainer = document.getElementById('parent-checkins-list');
  if (medContainer) {
    medContainer.innerHTML = state.medicineSchedules.map(item => `
      <div class="p-4 rounded-2xl bg-teal-50/60 border border-teal-200 flex items-center justify-between gap-3">
        <div>
          <span class="px-2 py-0.5 rounded-md bg-teal-600 text-white text-[10px] font-extrabold uppercase">${item.status}</span>
          <h4 class="text-base font-extrabold text-slate-900 mt-1">${item.title}</h4>
          <p class="text-xs text-slate-600">${item.pharmacy} • ${item.schedule}</p>
        </div>
        <button onclick="openBookingModal('h-101', 'Parent Proxy: ${item.title}')" class="px-4 py-2 rounded-xl bg-white hover:bg-teal-600 hover:text-white text-teal-800 border border-teal-300 text-xs font-extrabold cursor-pointer">${t('bookBtn')}</button>
      </div>
    `).join('');
  }
  if (checkInContainer) {
    checkInContainer.innerHTML = state.parentCheckIns.map(chk => `
      <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5">
        <div class="flex items-center justify-between">
          <span class="text-sm font-extrabold text-slate-900">${chk.volunteer}</span>
          <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-extrabold">✓ ${chk.otpVerified}</span>
        </div>
        <p class="text-xs font-bold text-teal-800">${chk.task} • ${chk.time}</p>
        <p class="text-xs text-slate-600">"${chk.note}"</p>
      </div>
    `).join('');
  }
}

function toggleHelperDuty(isOnline) {
  state.helperOnline = isOnline;
  const lbl = document.getElementById('helper-duty-label');
  if (lbl) {
    lbl.textContent = isOnline ? t('helperOnline') : t('helperOffline');
    lbl.className = isOnline ? 'text-sm font-extrabold text-teal-700' : 'text-sm font-extrabold text-slate-500';
  }
}

function renderHelperLiveApp() {
  const karmaEl = document.getElementById('helper-karma-points');
  const compEl = document.getElementById('helper-completed-count');
  const queueEl = document.getElementById('helper-live-queue');
  if (karmaEl) karmaEl.textContent = `${state.karmaPoints} pts`;
  if (compEl) compEl.textContent = `${state.completedTasks} Tasks`;
  if (!queueEl) return;

  queueEl.innerHTML = state.bookings.map(b => `
    <div class="p-4 rounded-2xl bg-teal-50/70 border-2 border-teal-300 space-y-2">
      <div class="flex items-center justify-between">
        <span class="px-2.5 py-0.5 rounded-md bg-slate-900 text-white text-xs font-extrabold">#${b.bookingId}</span>
        <span class="text-xs font-extrabold text-teal-800">OTP: ${b.otp}</span>
      </div>
      <p class="text-sm font-extrabold text-slate-900">${b.helperName} — ${b.note}</p>
    </div>
  `).join('');
}

function updateEarningsCalc(jobsPerWeek) {
  const jobs = parseInt(jobsPerWeek, 10);
  const gross = jobs * 4 * 350;
  const fee = Math.round(gross * 0.10);
  const net = gross - fee;
  document.getElementById('calc-jobs-label').textContent = jobs;
  document.getElementById('calc-gross').textContent = '₹' + gross.toLocaleString('en-IN');
  document.getElementById('calc-fee').textContent = '₹' + fee.toLocaleString('en-IN');
  document.getElementById('calc-net').textContent = '₹' + net.toLocaleString('en-IN');
}

function openSOSModal() {
  updateLocationUI();
  const modal = document.getElementById('sos-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  if (window.lucide) lucide.createIcons();
}

function closeSOSModal() {
  const modal = document.getElementById('sos-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function trigger112Call() {
  const status = document.getElementById('sos-call-status');
  if (status) status.classList.remove('hidden');
  showToast('112 Emergency Dispatch & Live GPS Beacon Sent!');
}

function updateBookingBadges() {
  const count = state.bookings.length;
  const dBadge = document.getElementById('desktop-booking-badge');
  const mBadge = document.getElementById('mobile-booking-badge');
  if (dBadge) dBadge.textContent = count;
  if (mBadge) mBadge.textContent = count;
}

function openActiveBookingsDrawer() {
  const list = document.getElementById('active-bookings-list');
  list.innerHTML = state.bookings.map(b => `
    <div onclick="state.activeModalBookingId='${b.bookingId}'; closeActiveBookingsDrawer(); renderBookingModalContent(); document.getElementById('booking-modal').classList.remove('hidden'); document.getElementById('booking-modal').classList.add('flex');" class="p-4 rounded-2xl bg-teal-50 border border-teal-300 cursor-pointer flex items-center justify-between">
      <div>
        <span class="text-xs font-extrabold text-teal-800">#${b.bookingId} • OTP ${b.otp}</span>
        <h4 class="text-base font-extrabold text-slate-900">${b.helperName}</h4>
      </div>
      <span class="text-xs font-extrabold text-teal-700">${b.priceText}</span>
    </div>
  `).join('');
  const modal = document.getElementById('active-bookings-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeActiveBookingsDrawer() {
  const modal = document.getElementById('active-bookings-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function showToast(msg) {
  const banner = document.getElementById('toast-banner');
  const text = document.getElementById('toast-message');
  if (!banner || !text) return;
  text.textContent = msg;
  banner.classList.remove('hidden');
  banner.classList.add('flex');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    banner.classList.add('hidden');
    banner.classList.remove('flex');
  }, 3200);
}

// Initialize Everything on Page Load
document.addEventListener('DOMContentLoaded', () => {
  startLivePrecisionClock();
  applyLanguageToDOM(state.language);
  applySeniorMode(state.seniorMode);
  updateLocationUI();
  renderHelpers();
  renderRadarMap();
  renderFamilyDashboard();
  renderHelperLiveApp();
  updateBookingBadges();
  detectExactLocation(true);
  if (window.lucide) lucide.createIcons();
});
