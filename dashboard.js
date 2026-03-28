/* ===== DATA ===== */
const FLIGHTS = [
  { id:'SK-447', airline:'SkyAir', from:'JFK', fromCity:'New York', to:'DXB', toCity:'Dubai', dep:'22:45', arr:'18:30+1', date:'Jun 15, 2025', duration:'12h 45m', status:'boarding', gate:'B14', terminal:'T2', seat:'14A', class:'Business', meal:'Selected', price:'$1,240' },
  { id:'EK-512', airline:'Emirates', from:'DXB', fromCity:'Dubai', to:'SIN', toCity:'Singapore', dep:'09:20', arr:'21:05', date:'Jun 22, 2025', duration:'7h 45m', status:'ontime', gate:'A22', terminal:'T3', seat:'32C', class:'Economy', meal:'Pending', price:'$680' },
  { id:'SQ-317', airline:'Singapore Air', from:'SIN', fromCity:'Singapore', to:'SYD', toCity:'Sydney', dep:'13:15', arr:'23:40', date:'Jun 28, 2025', duration:'8h 25m', status:'ontime', gate:'C08', terminal:'T1', seat:'8F', class:'Premium Economy', meal:'Selected', price:'$920' },
  { id:'QF-002', airline:'Qantas', from:'SYD', fromCity:'Sydney', to:'JFK', toCity:'New York', dep:'16:55', arr:'22:10', date:'Jul 05, 2025', duration:'17h 15m', status:'delayed', gate:'D18', terminal:'T1', seat:'22A', class:'Economy', meal:'Pending', price:'$1,100', delayReason:'Crew availability — 45 min delay' },
  { id:'BA-178', airline:'British Airways', from:'JFK', fromCity:'New York', to:'LHR', toCity:'London', dep:'11:30', arr:'23:45', date:'Mar 02, 2025', duration:'7h 15m', status:'completed', gate:'B06', terminal:'T7', seat:'18D', class:'Economy', meal:'Selected', price:'$750' },
  { id:'LH-401', airline:'Lufthansa', from:'LHR', fromCity:'London', to:'FRA', toCity:'Frankfurt', dep:'07:10', arr:'10:05', date:'Feb 10, 2025', duration:'1h 55m', status:'completed', gate:'E31', terminal:'T2', seat:'5C', class:'Business', meal:'Selected', price:'$380' },
  { id:'AF-006', airline:'Air France', from:'CDG', fromCity:'Paris', to:'JFK', toCity:'New York', dep:'14:30', arr:'17:20', date:'Jan 18, 2025', duration:'8h 50m', status:'cancelled', gate:'F12', terminal:'T2F', seat:'24B', class:'Economy', meal:'N/A', price:'$0', cancelReason:'Strike action' },
];

const MEALS = [
  { id:1, name:'Grilled Atlantic Salmon', desc:'Pan-seared with lemon butter, roasted asparagus & basmati rice', emoji:'🍣', tags:['Gluten-Free','Halal'], cat:'halal gf' },
  { id:2, name:'Chicken Tikka Masala', desc:'Classic Indian curry with fragrant basmati rice and garlic naan', emoji:'🍛', tags:['Halal','Spicy'], cat:'halal' },
  { id:3, name:'Vegan Buddha Bowl', desc:'Quinoa, roasted chickpeas, avocado, rainbow vegetables & tahini', emoji:'🥗', tags:['Vegan','Gluten-Free'], cat:'vegan gf' },
  { id:4, name:'Beef Wellington', desc:'Premium tenderloin wrapped in flaky pastry with truffle jus', emoji:'🥩', tags:['Premium'], cat:'all' },
  { id:5, name:'Mediterranean Pasta', desc:'Penne with roasted tomatoes, olives, capers & basil pesto', emoji:'🍝', tags:['Vegetarian'], cat:'veg' },
  { id:6, name:'Japanese Bento Box', desc:'Sushi rolls, edamame, miso soup, pickled ginger & matcha dessert', emoji:'🍱', tags:['Gluten-Free'], cat:'gf' },
  { id:7, name:'Garden Fresh Salad', desc:'Mixed greens, cherry tomatoes, cucumber & lemon vinaigrette', emoji:'🥬', tags:['Vegan','Light'], cat:'vegan veg' },
  { id:8, name:'Lamb Rack with Herbs', desc:'Rosemary-crusted lamb with roasted root vegetables & mint sauce', emoji:'🍖', tags:['Halal','Premium'], cat:'halal' },
  { id:9, name:'Seasonal Fruit Platter', desc:'Fresh seasonal fruits with honey yogurt dip', emoji:'🍊', tags:['Vegan','Gluten-Free','Light'], cat:'vegan gf' },
  { id:10, name:'Cheese & Crackers Board', desc:'Premium aged cheeses, fig jam, nuts & artisan crackers', emoji:'🧀', tags:['Vegetarian'], cat:'veg' },
];

const LOUNGES = [
  { name:'SkyTrack Platinum Lounge', location:'Terminal 2, Level 3 — Gate B Area', tier:'platinum', hours:'05:00 – 23:59', amenities:['WiFi','Shower','Sleep Pods','Bar','Restaurant','Spa','Private Rooms'], meals:['Full à la carte dining','Cocktail bar','Artisan coffee bar','Premium wine selection'], desc:'Our flagship lounge featuring panoramic runway views and Michelin-starred cuisine.' },
  { name:'SkyTrack Gold Lounge', location:'Terminal 4, Level 2 — International Departures', tier:'gold', hours:'06:00 – 22:00', amenities:['WiFi','Shower','Buffet','Bar','Reading Room'], meals:['International buffet','Self-serve bar','Fresh juices','Barista coffee'], desc:'Comfortable lounge with international buffet and dedicated quiet zones.' },
  { name:'Business Class Lounge', location:'Terminal 2, Level 4 — Near Gate A20', tier:'gold', hours:'24 hours', amenities:['WiFi','Shower','Fine Dining','Premium Bar','Meeting Rooms'], meals:['Business dining menu','Premium spirits','Champagne','Afternoon tea'], desc:'Exclusive lounge for business class passengers with dedicated service.' },
  { name:'Sky Hub Lounge', location:'Airside, Terminal 3 — Central Hub', tier:'gold', hours:'05:30 – 23:30', amenities:['WiFi','Buffet','Bar','Kids Zone','News Stand'], meals:['Continental breakfast','Hot buffet','Light snacks','Soft drinks & coffee'], desc:'Family-friendly lounge with children\'s play area and diverse food options.' },
];

const ALERTS = [
  { type:'critical', icon:'⚡', title:'Boarding Now: SK-447', desc:'Boarding has commenced for Flight SK-447 to Dubai. Proceed immediately to Gate B14, Terminal 2. Boarding closes in 18 minutes.', time:'2 min ago' },
  { type:'warning', icon:'🌩️', title:'Weather Advisory: DXB Route', desc:'Moderate turbulence expected between FL320-FL380 over the Arabian Gulf. Captain has been briefed. Expect a smooth ride below FL300.', time:'15 min ago' },
  { type:'warning', icon:'⏰', title:'Delay Notice: QF-002', desc:'Your return flight QF-002 from Sydney has been delayed by 45 minutes due to crew availability. New departure time: 17:40.', time:'1 hr ago' },
  { type:'info', icon:'ℹ️', title:'Gate Change: SK-447', desc:'Your outbound flight SK-447 gate has been confirmed as B14 (previously B09). The gate is located 5 minutes from the lounge.', time:'2 hr ago' },
  { type:'success', icon:'✅', title:'Check-in Open: SK-447', desc:'Online check-in is now open for your flight to Dubai. Select your seat and download your boarding pass.', time:'6 hr ago' },
  { type:'info', icon:'🍽️', title:'Meal Reminder: EK-512', desc:'Don\'t forget to pre-select your in-flight meal for Flight EK-512. Selection closes 24 hours before departure.', time:'1 day ago' },
  { type:'success', icon:'🏆', title:'Points Earned', desc:'You earned 2,400 SkyMiles from your last British Airways flight JFK-LHR. Your total balance is now 18,400 points.', time:'2 days ago' },
  { type:'info', icon:'🛂', title:'Check-in Reminder: EK-512', desc:'Check-in for your Singapore flight opens in 3 days. We recommend checking in early for your preferred seat.', time:'3 days ago' },
];

const AIRPORT_DATA = {
  jfk: {
    terminals: [
      { name:'Terminal 1 (International)', gates:['A1','A2','A3','A4','A5','A6','A7','A8','A9','A10'] },
      { name:'Terminal 2 (SkyAir)', gates:['B1','B2','B4','B6','B8','B10','B12','B14','B16','B18','B20'] },
      { name:'Terminal 4 (Delta/SkyTeam)', gates:['C1','C2','C3','C4','C5','C6','C7','C8','C9','C10','C11','C12'] },
      { name:'Terminal 7 (British Airways)', gates:['D1','D2','D3','D4','D5','D6','D7','D8'] },
    ],
    myGate: 'B14',
    boardingGates: ['B14', 'C3'],
    amenities: ['🍔 Shake Shack — T2, Level 3','☕ Starbucks — T4, Level 1','💆 XpresSpa — T4, Level 2','🛍 Hudson News — All Terminals','💊 Pharmacy — T2, Level 2','🏧 ATM — All Terminals','🚿 Shower Suites — T1, Level 3','🎮 Kids Zone — T4, Level 2'],
  },
  dxb: {
    terminals: [
      { name:'Concourse A', gates:['A1','A2','A3','A4','A5','A6','A7','A8','A9','A10','A20','A22','A24','A26'] },
      { name:'Concourse B', gates:['B1','B2','B3','B4','B5','B6','B8','B10','B12','B15'] },
      { name:'Concourse C', gates:['C1','C2','C3','C4','C5','C6','C7','C8'] },
    ],
    myGate: 'A22',
    boardingGates: ['A22'],
    amenities: ['🍽 Caviar House — Concourse A','☕ Costa Coffee — All Concourses','🛍 Dubai Duty Free — All Areas','💆 Timeless Spa — T1, Level 3','💊 Boots Pharmacy — Concourse B','🏧 ATM — All Areas'],
  },
  lhr: {
    terminals: [
      { name:'Terminal 2 (Star Alliance)', gates:['A1','A2','A3','A4','A5','A6','A7','A8','A9','A10','A11','A12','B1','B2','B3','B4'] },
      { name:'Terminal 3 (OneWorld)', gates:['C1','C2','C3','C4','C5','C6','C7','C8','C9','C10'] },
      { name:'Terminal 5 (British Airways)', gates:['D1','D2','D3','D4','D5','D6','D7','D8','D9','D10','E1','E2','E3','E4','E5'] },
    ],
    myGate: 'A5',
    boardingGates: ['D3'],
    amenities: ['🥗 Carluccio\'s — T2','🍺 Gordon Ramsay Plane Food — T5','☕ Pret A Manger — All Terminals','🛍 WHSmith — All Terminals','💆 Natura Bissé Spa — T5'],
  },
  sin: {
    terminals: [
      { name:'Terminal 1', gates:['A1','A2','A3','A4','A5','A6','A7','A8','B1','B2','B3','B4','B5','B6'] },
      { name:'Terminal 2', gates:['C1','C2','C3','C4','C5','C6','C7','C8','D1','D2','D3','D4'] },
      { name:'Terminal 3', gates:['E1','E2','E3','E4','E5','E6','E7','E8','F1','F2','F3','F4'] },
      { name:'Jewel Changi', gates:[] },
    ],
    myGate: 'C8',
    boardingGates: ['C8'],
    amenities: ['🌿 Butterfly Garden — T3','☕ Toast Box — All Terminals','🎮 Gaming Zone — T2','🛍 DFS Galleria — T2','🏊 Roof Garden — T1, L3','🍜 Kopitiam Food Court — All Terminals'],
  }
};

const CHAT_RESPONSES = {
  'boarding': ['Your flight SK-447 is **currently boarding** at Gate B14, Terminal 2! You have approximately 18 minutes before boarding closes. Proceed to Gate B14 now! 🚀', 'Gate B14 is about a 6-minute walk from the SkyTrack Gold Lounge.'],
  'delay': ['Your QF-002 flight from Sydney has a **45-minute delay**. New departure is at 17:40. The delay is due to crew availability. I\'ll keep you updated!', 'I\'ll send you an automatic alert 30 minutes before the new departure time.'],
  'gate': ['Your current flight SK-447 is at **Gate B14, Terminal 2**. It\'s about 5 minutes from the lounge. Head there soon — boarding is in progress! ✈️'],
  'meal': ['You\'ve selected a meal for SK-447 ✅. For your next flight EK-512, your meal selection is still **pending**. I can help you choose right now — want to see the options?'],
  'lounge': ['You have access to the **SkyTrack Gold Lounge** in Terminal 2, Level 3. It\'s open until 23:59. Amenities include WiFi, showers, buffet, and a bar 🥂. Want directions?'],
  'weather': ['Current weather along your JFK→DXB route: ☁️ **Partly cloudy** at departure. Turbulence expected at FL320–FL380 over the Arabian Gulf. Recommend keeping seatbelt fastened during that segment.'],
  'checkin': ['Check-in for SK-447 is **open now**! You can check in online, select/change your seat, and download your boarding pass. Want me to guide you to the check-in page?'],
  'seat': ['Your current seat assignment on SK-447 is **14A** (Business Class, window seat). This is a great seat! If you\'d like to change it, I can help — though seat changes may be limited at this point.'],
  'cancel': ['I can help you cancel a flight. Please note cancellation policies vary by fare type. For SK-447 (departing today), cancellation may have fees. Want me to check the cancellation policy for a specific flight?'],
  'reschedule': ['To reschedule a flight, I can check available alternatives for your route and dates. Which flight would you like to reschedule? I\'ll pull up the best options for you 📅'],
  'points': ['Your current SkyMiles balance is **18,400 points** 🌟 — Gold Status! You need 31,600 more points to reach Platinum. Your next flight SK-447 will earn approximately 3,200 miles.'],
  'risk': ['**Current Risk Score: 42/100 (Low-Moderate)** 🟡\n• Weather: Low concern\n• Traffic: Moderate\n• Delays: Low probability\n\nYour SK-447 flight looks good to go! Minor weather advisory for the Arabian Sea crossing.'],
  'default': ['I\'m SkyBot, your personal aviation assistant! I can help you with:\n• ✈️ Flight status & boarding info\n• 🍽️ Meal selection\n• 🛋️ Lounge access\n• ⚠️ Delay & gate alerts\n• 🗺️ Airport navigation\n• 📊 Risk scores\n\nWhat can I help you with today?']
};

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  renderUpcomingFlights();
  renderFlightCards();
  initMiniMap();
  renderMeals('all');
  renderLounges();
  renderAlerts();
  renderRisk();
  renderAirport('jfk');
  startClock();
  initSearchResults();
  setTimeout(() => addChatMessage('bot', 'Hi Alex! 👋 I\'m SkyBot, your AI flight assistant. Your flight SK-447 to Dubai is **boarding now** at Gate B14. Need any help?'), 2000);
});

/* ===== CLOCK ===== */
function startClock() {
  const update = () => {
    const now = new Date();
    const h = String(now.getHours()).padStart(2,'0');
    const m = String(now.getMinutes()).padStart(2,'0');
    const s = String(now.getSeconds()).padStart(2,'0');
    document.getElementById('clockDisplay').textContent = `${h}:${m}:${s} UTC`;
  };
  update(); setInterval(update, 1000);
}

/* ===== PAGE NAV ===== */
function showPage(id, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  if (el) el.classList.add('active');
  document.getElementById('pageTitle').textContent = el ? el.textContent.trim() : id;
  if (id === 'map') setTimeout(initFullMap, 100);
  return false;
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

/* ===== UPCOMING FLIGHTS ===== */
function renderUpcomingFlights() {
  const container = document.getElementById('upcomingFlights');
  const upcoming = FLIGHTS.filter(f => ['ontime','boarding','delayed'].includes(f.status)).slice(0,3);
  container.innerHTML = upcoming.map(f => `
    <div class="flight-item">
      <div>
        <div class="fi-airline">${f.airline}</div>
        <div class="fi-flight-num">${f.id}</div>
      </div>
      <div class="fi-route">
        <div><div class="fi-code">${f.from}</div><div class="fi-time">${f.dep}</div></div>
        <div class="fi-arrow">——✈——</div>
        <div><div class="fi-code">${f.to}</div><div class="fi-time">${f.arr}</div></div>
      </div>
      <div class="fi-duration">${f.date}<br>${f.duration}</div>
      <span class="fi-status status-${f.status}">${statusLabel(f.status)}</span>
      <div class="fi-actions">
        <button class="fi-action-btn" onclick="showFlightDetail('${f.id}')">Details</button>
        <button class="fi-action-btn" onclick="rescheduleModal('${f.id}')">Reschedule</button>
        <button class="fi-action-btn danger" onclick="cancelFlight('${f.id}')">Cancel</button>
      </div>
    </div>
  `).join('');
}

function statusLabel(s) {
  return { ontime:'On Time', delayed:'Delayed', boarding:'Boarding', cancelled:'Cancelled', completed:'Completed' }[s] || s;
}

/* ===== FLIGHT CARDS ===== */
function renderFlightCards(filter = 'all') {
  const container = document.getElementById('flightCards');
  let data = FLIGHTS;
  if (filter !== 'all') data = FLIGHTS.filter(f => f.status === filter);
  container.innerHTML = data.map(f => `
    <div class="flight-card">
      <div class="fc-top">
        <div>
          <div class="fc-num">${f.id} · ${f.airline}</div>
          <div class="fc-date">${f.date}</div>
        </div>
        <span class="fi-status status-${f.status}">${statusLabel(f.status)}</span>
      </div>
      <div class="fc-route">
        <div><div class="fc-code">${f.from}</div><div class="fc-city">${f.fromCity}</div></div>
        <div class="fc-line"></div>
        <div style="text-align:right"><div class="fc-code">${f.to}</div><div class="fc-city">${f.toCity}</div></div>
      </div>
      <div class="fc-meta">
        <div class="fc-meta-item"><span>Departs</span><span>${f.dep}</span></div>
        <div class="fc-meta-item"><span>Arrives</span><span>${f.arr}</span></div>
        <div class="fc-meta-item"><span>Gate</span><span>${f.gate} · ${f.terminal}</span></div>
        <div class="fc-meta-item"><span>Seat</span><span>${f.seat} · ${f.class}</span></div>
        <div class="fc-meta-item"><span>Meal</span><span>${f.meal}</span></div>
        <div class="fc-meta-item"><span>Price</span><span>${f.price}</span></div>
      </div>
      ${f.delayReason ? `<div style="margin-top:10px;padding:8px 12px;background:rgba(232,200,74,0.08);border-radius:8px;font-size:12px;color:var(--accent)">⚠ ${f.delayReason}</div>` : ''}
      ${f.cancelReason ? `<div style="margin-top:10px;padding:8px 12px;background:rgba(232,74,74,0.08);border-radius:8px;font-size:12px;color:var(--danger)">✕ ${f.cancelReason}</div>` : ''}
      <div class="fc-actions">
        <button class="fc-btn primary" onclick="showFlightDetail('${f.id}')">View Details</button>
        ${['ontime','boarding','delayed'].includes(f.status) ? `<button class="fc-btn" onclick="rescheduleModal('${f.id}')">Reschedule</button>` : ''}
        ${['ontime','boarding','delayed'].includes(f.status) ? `<button class="fc-btn danger" onclick="cancelFlight('${f.id}')">Cancel</button>` : ''}
      </div>
    </div>
  `).join('');
}

function filterFlights(filter, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderFlightCards(filter);
}

function showFlightDetail(id) {
  const f = FLIGHTS.find(x => x.id === id);
  if (!f) return;
  showToast(`${f.id}: ${f.from} → ${f.to} · Gate ${f.gate} · Seat ${f.seat}`, 'info');
}

function rescheduleModal(id) {
  showToast(`Rescheduling ${id} — Opening calendar...`, 'warning');
  setTimeout(() => showPage('book', document.querySelector('[data-page=book]')), 500);
}

function cancelFlight(id) {
  if (confirm(`Cancel flight ${id}? Cancellation fees may apply.`)) {
    const f = FLIGHTS.find(x => x.id === id);
    if (f) { f.status = 'cancelled'; f.cancelReason = 'Cancelled by passenger'; }
    renderFlightCards(); renderUpcomingFlights();
    showToast(`Flight ${id} cancelled. Refund processing...`, 'warning');
  }
}

/* ===== MAPS ===== */
let miniMapInit = false, fullMapInit = false;

const FLIGHT_PATHS = [
  { from:[40.6413,-73.7781], to:[25.2532,55.3657], color:'#4a9eff', label:'SK-447 JFK→DXB' },
  { from:[25.2532,55.3657], to:[1.3644,103.9915], color:'#e8c84a', label:'EK-512 DXB→SIN' },
  { from:[1.3644,103.9915], to:[-33.9399,151.1753], color:'#4ae88a', label:'SQ-317 SIN→SYD' },
  { from:[-33.9399,151.1753], to:[40.6413,-73.7781], color:'#e84a4a', label:'QF-002 SYD→JFK' },
];

const LIVE_FLIGHTS = [
  [51.5074,-0.1278],[48.8566,2.3522],[52.3676,4.9041],[41.9028,12.4964],
  [40.4168,-3.7038],[55.7558,37.6173],[35.6762,139.6503],[22.3964,114.1095],
  [28.6139,77.209],[37.7749,-122.4194],[34.0522,-118.2437],[19.4326,-99.1332],
  [-23.5505,-46.6333],[-34.6037,-58.3816],[30.0444,31.2357],[6.5244,3.3792],
];

function initMiniMap() {
  if (miniMapInit) return;
  miniMapInit = true;
  const map = L.map('miniMap', { zoomControl:false, attributionControl:false, scrollWheelZoom:false, dragging:false });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:4 }).addTo(map);
  map.setView([20, 0], 1);
  FLIGHT_PATHS.forEach(path => {
    L.polyline([path.from, path.to], { color:path.color, weight:2, opacity:0.7, dashArray:'6 4' }).addTo(map);
    const mid = [(path.from[0]+path.to[0])/2, (path.from[1]+path.to[1])/2];
    L.circleMarker(mid, { radius:4, color:path.color, fillColor:path.color, fillOpacity:1, weight:0 }).addTo(map);
  });
}

function initFullMap() {
  if (fullMapInit) return;
  fullMapInit = true;
  const map = L.map('fullMap', { zoomControl:true, attributionControl:false });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:18 }).addTo(map);
  map.setView([20, 10], 2);
  FLIGHT_PATHS.forEach(path => {
    L.polyline([path.from, path.to], { color:path.color, weight:2.5, opacity:0.8, dashArray:'8 5' }).addTo(map)
     .bindPopup(`<b style="color:#0a0b10">${path.label}</b>`);
    const airIcon = L.divIcon({ html:`<div style="color:${path.color};font-size:16px">✈</div>`, className:'', iconSize:[16,16] });
    const mid = [(path.from[0]+path.to[0])/2, (path.from[1]+path.to[1])/2];
    L.marker(mid, { icon:airIcon }).addTo(map).bindPopup(`<b style="color:#0a0b10">${path.label}</b>`);
  });
  LIVE_FLIGHTS.forEach(pos => {
    const liveIcon = L.divIcon({ html:`<div style="color:#4ae88a;font-size:12px;opacity:0.6">✈</div>`, className:'', iconSize:[12,12] });
    L.marker(pos, { icon:liveIcon }).addTo(map);
  });
  // Airport markers
  [[40.6413,-73.7781,'JFK'],[25.2532,55.3657,'DXB'],[1.3644,103.9915,'SIN'],[-33.9399,151.1753,'SYD'],[51.477,-0.461,'LHR']].forEach(([lat,lng,code]) => {
    L.circleMarker([lat,lng], { radius:6, color:'#4a9eff', fillColor:'#4a9eff', fillOpacity:0.8, weight:2 }).addTo(map).bindPopup(`<b style="color:#0a0b10">${code}</b>`);
  });
}

/* ===== AIRPORT ===== */
function renderAirport(code) {
  const data = AIRPORT_DATA[code];
  const container = document.getElementById('airportLayout');
  container.innerHTML = `
    <div style="margin-bottom:20px">
      <h4 style="font-family:Syne,sans-serif;font-size:13px;color:var(--accent);letter-spacing:1px;text-transform:uppercase;margin-bottom:4px">Terminals & Gates</h4>
      <p style="font-size:12px;color:var(--text-muted)">🟡 = Your Gate &nbsp;|&nbsp; 🟢 = Currently Boarding</p>
    </div>
    ${data.terminals.map(t => `
      <div class="terminal">
        <h4>${t.name}</h4>
        <div class="gates-row">
          ${t.gates.map(g => `<div class="gate ${g===data.myGate?'my-gate':''} ${data.boardingGates.includes(g)?'boarding':''}" onclick="gateClick('${g}')">${g}</div>`).join('')}
          ${t.gates.length === 0 ? '<p style="color:var(--text-muted);font-size:13px">Shopping & dining complex</p>' : ''}
        </div>
      </div>
    `).join('')}
    <div style="margin-top:24px">
      <h4 style="font-family:Syne,sans-serif;font-size:15px;font-weight:700;margin-bottom:12px">Airport Amenities</h4>
      <div class="airport-amenities">
        ${data.amenities.map(a => {
          const parts = a.split(' — ');
          return `<div class="amenity-card"><div class="amenity-icon">${parts[0].split(' ')[0]}</div><div class="amenity-name">${parts[0].slice(2)}</div><div class="amenity-location">${parts[1]||''}</div></div>`;
        }).join('')}
      </div>
    </div>
  `;
}

function updateAirport() {
  renderAirport(document.getElementById('airportSelect').value);
}

function gateClick(gate) {
  showToast(`Gate ${gate} — Click for directions & info`, 'info');
}

/* ===== MEALS ===== */
let selectedMeals = new Set();

function renderMeals(filter) {
  const container = document.getElementById('mealsGrid');
  let meals = filter === 'all' ? MEALS : MEALS.filter(m => m.cat.includes(filter));
  container.innerHTML = meals.map(m => `
    <div class="meal-card" id="meal-${m.id}">
      <div class="meal-img">${m.emoji}</div>
      <div class="meal-info">
        <div class="meal-name">${m.name}</div>
        <div class="meal-desc">${m.desc}</div>
        <div class="meal-tags">${m.tags.map(t=>`<span class="meal-tag">${t}</span>`).join('')}</div>
        <button class="meal-select-btn ${selectedMeals.has(m.id)?'selected':''}" onclick="selectMeal(${m.id})">
          ${selectedMeals.has(m.id)?'Selected ✓':'Select This Meal'}
        </button>
      </div>
    </div>
  `).join('');
}

function selectMeal(id) {
  if (selectedMeals.has(id)) selectedMeals.delete(id);
  else { selectedMeals.clear(); selectedMeals.add(id); }
  const meal = MEALS.find(m => m.id === id);
  renderMeals(document.querySelector('.meal-cat.active')?.textContent?.trim()?.toLowerCase()?.split(' ')[0] || 'all');
  if (selectedMeals.has(id)) showToast(`✓ ${meal.name} selected for SK-447`, 'success');
}

function filterMeals(filter, btn) {
  document.querySelectorAll('.meal-cat').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMeals(filter);
}

/* ===== LOUNGES ===== */
function renderLounges() {
  const container = document.getElementById('loungeCards');
  container.innerHTML = LOUNGES.map(l => `
    <div class="lounge-card">
      <div class="lounge-top">
        <div>
          <div class="lounge-name">${l.name}</div>
          <div class="lounge-location">📍 ${l.location}</div>
        </div>
        <span class="lounge-tier ${l.tier}">${l.tier.toUpperCase()}</span>
      </div>
      <p style="font-size:12px;color:var(--text-muted);margin-bottom:12px">${l.desc}</p>
      <div class="lounge-amenities">${l.amenities.map(a=>`<span class="la-tag">${a}</span>`).join('')}</div>
      <div class="lounge-meals"><strong>🍽 Food & Drinks</strong>${l.meals.map(m=>`<span style="display:block;padding:2px 0">• ${m}</span>`).join('')}</div>
      <div class="lounge-hours">🕐 Hours: ${l.hours}</div>
      <button class="lounge-btn" onclick="showToast('Showing directions to ${l.name}','info')">Get Directions & Access</button>
    </div>
  `).join('');
}

/* ===== ALERTS ===== */
function renderAlerts() {
  const container = document.getElementById('alertsList');
  container.innerHTML = ALERTS.map(a => `
    <div class="alert-item">
      <div class="ai-icon ${a.type}">${a.icon}</div>
      <div class="ai-content">
        <div class="ai-title">${a.title}</div>
        <div class="ai-desc">${a.desc}</div>
        <div class="ai-time">${a.time}</div>
      </div>
      <span class="ai-badge fi-status status-${a.type==='critical'?'boarding':a.type==='warning'?'delayed':a.type==='success'?'ontime':'ontime'}">${a.type.toUpperCase()}</span>
    </div>
  `).join('');
}

function dismissAlert() {
  const banner = document.getElementById('alertBanner');
  banner.style.height = '0'; banner.style.overflow = 'hidden';
}

/* ===== RISK ===== */
const RISK_FLIGHTS = [
  { id:'SK-447', route:'JFK → DXB', score:42, level:'Low-Moderate', color:'#e8c84a', factors:[{n:'Weather',v:35,c:'#e8c84a'},{n:'Air Traffic',v:55,c:'#4ae88a'},{n:'Delay History',v:20,c:'#4ae88a'},{n:'Crew Status',v:10,c:'#4ae88a'}] },
  { id:'EK-512', route:'DXB → SIN', score:18, level:'Low', color:'#4ae88a', factors:[{n:'Weather',v:15,c:'#4ae88a'},{n:'Air Traffic',v:20,c:'#4ae88a'},{n:'Delay History',v:18,c:'#4ae88a'},{n:'Crew Status',v:5,c:'#4ae88a'}] },
  { id:'QF-002', route:'SYD → JFK', score:68, level:'Moderate', color:'#e88a4a', factors:[{n:'Weather',v:45,c:'#e8c84a'},{n:'Air Traffic',v:75,c:'#e88a4a'},{n:'Delay History',v:80,c:'#e84a4a'},{n:'Crew Status',v:60,c:'#e88a4a'}] },
];

function renderRisk() {
  const container = document.getElementById('riskDashboard');
  const main = RISK_FLIGHTS[0];
  container.innerHTML = `
    <div class="risk-big-card" style="grid-column:1">
      <div class="risk-score-main">
        <div style="font-size:13px;color:var(--text-muted);margin-bottom:8px;font-family:Syne,sans-serif;letter-spacing:1px">SK-447 RISK SCORE</div>
        <div class="score-num" style="color:${main.color}">${main.score}</div>
        <div class="score-label">out of 100</div>
        <div class="score-level" style="background:rgba(232,200,74,0.1);color:${main.color};border:1px solid ${main.color}33">${main.level}</div>
      </div>
    </div>
    <div class="risk-big-card" style="grid-column:2">
      <div style="font-family:Syne,sans-serif;font-weight:700;margin-bottom:16px">Risk Factors</div>
      ${main.factors.map(f=>`
        <div class="risk-factor-item">
          <div class="rf-header"><span class="rf-label">${f.n}</span><span class="rf-val">${f.v}%</span></div>
          <div class="rf-progress"><div style="width:${f.v}%;background:${f.c}"></div></div>
        </div>
      `).join('')}
    </div>
    <div class="risk-big-card" style="grid-column:3">
      <div style="font-family:Syne,sans-serif;font-weight:700;margin-bottom:16px">Weather Insight</div>
      <div style="font-size:13px;color:var(--text-muted);line-height:1.7">
        🌤 <strong>JFK:</strong> Clear skies, 22°C<br>
        🌩 <strong>Mid-Atlantic:</strong> Turbulence possible FL320+<br>
        🌬 <strong>Arabian Gulf:</strong> Moderate crosswind<br>
        ☀️ <strong>DXB:</strong> Clear, 38°C, winds SE 15 kts<br><br>
        <span style="color:var(--accent)">Advisory: Consider seat 14A (wing) for a smoother ride during the turbulence segment.</span>
      </div>
    </div>
    <div class="risk-flights-col">
      <div style="font-family:Syne,sans-serif;font-weight:700;margin-bottom:16px">All Flight Risk Scores</div>
      ${RISK_FLIGHTS.map(rf=>`
        <div class="risk-flight-row">
          <div><div class="rfr-flight">${rf.id}</div><div class="rfr-route">${rf.route}</div></div>
          <div style="flex:1;margin:0 20px">
            <div style="height:6px;background:rgba(255,255,255,0.06);border-radius:3px;overflow:hidden">
              <div style="width:${rf.score}%;height:100%;background:${rf.color};border-radius:3px;transition:width 1s ease"></div>
            </div>
          </div>
          <div class="rfr-score" style="color:${rf.color}">${rf.score}</div>
          <div style="margin-left:12px;font-size:11px;padding:3px 10px;border-radius:20px;background:${rf.color}1a;color:${rf.color}">${rf.level}</div>
        </div>
      `).join('')}
    </div>
  `;
}

/* ===== BOOKING ===== */
function searchFlights() {
  const container = document.getElementById('searchResults');
  container.innerHTML = '<div style="text-align:center;padding:20px;color:var(--text-muted)">🔍 Searching flights...</div>';
  setTimeout(() => {
    const results = [
      { airline:'Emirates', flightNum:'EK-201', dep:'07:25', arr:'06:20+1', duration:'14h 55m', stops:'Non-stop', price:'1,240', class:'Business' },
      { airline:'British Airways', flightNum:'BA-113', dep:'11:30', arr:'08:45+1', duration:'13h 15m', stops:'Non-stop', price:'890', class:'Economy' },
      { airline:'Qatar Airways', flightNum:'QR-022', dep:'22:55', arr:'19:30+1', duration:'12h 35m', stops:'1 stop', price:'760', class:'Economy' },
      { airline:'Air India', flightNum:'AI-101', dep:'14:10', arr:'13:25+1', duration:'15h 15m', stops:'Non-stop', price:'680', class:'Economy' },
    ];
    container.innerHTML = results.map(r => `
      <div class="result-card">
        <div class="result-airline">${r.airline}<br><small style="color:var(--text-muted)">${r.flightNum}</small></div>
        <div><div class="result-time">${r.dep}</div><div style="font-size:11px;color:var(--text-muted)">JFK</div></div>
        <div class="result-duration">
          <div style="font-size:12px;margin-bottom:4px">${r.duration}</div>
          <div style="height:1px;background:var(--card-border);position:relative;margin:6px 0"><span style="position:absolute;left:50%;top:-8px;transform:translateX(-50%);font-size:12px">✈</span></div>
          <div style="font-size:11px;color:var(--text-muted)">${r.stops}</div>
        </div>
        <div><div class="result-time">${r.arr}</div><div style="font-size:11px;color:var(--text-muted)">DXB</div></div>
        <div class="result-price">$${r.price}<small>${r.class}</small></div>
        <button class="book-btn" onclick="bookFlight('${r.flightNum}','$${r.price}')">Book</button>
      </div>
    `).join('');
  }, 1200);
}

function bookFlight(id, price) {
  showToast(`✈ Booking ${id} for ${price} — Redirecting to payment...`, 'success');
}

function swapAirports() {
  const codeEl = document.getElementById('destCode');
  const nameEl = document.getElementById('destName');
  const temp = codeEl.textContent;
  codeEl.textContent = 'JFK';
  nameEl.textContent = 'New York, US';
  showToast('Airports swapped', 'info');
}

function initSearchResults() {
  document.querySelectorAll('.trip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.trip-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

/* ===== CHATBOT ===== */
let chatOpen = false;

function toggleChat() {
  chatOpen = !chatOpen;
  const c = document.getElementById('chatbot');
  if (chatOpen) { c.classList.add('open'); document.getElementById('chatFab').querySelector('.fab-badge').textContent = ''; }
  else { c.classList.remove('open'); }
}

function addChatMessage(type, text) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `msg ${type}`;
  div.innerHTML = text.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>');
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function showTyping() {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg typing'; div.id = 'typingIndicator';
  div.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function removeTyping() {
  const t = document.getElementById('typingIndicator');
  if (t) t.remove();
}

function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  addChatMessage('user', msg);
  input.value = '';
  showTyping();
  const lower = msg.toLowerCase();
  let resp = CHAT_RESPONSES.default[0];
  for (const [key, resps] of Object.entries(CHAT_RESPONSES)) {
    if (key !== 'default' && lower.includes(key)) { resp = resps[Math.floor(Math.random()*resps.length)]; break; }
  }
  setTimeout(() => { removeTyping(); addChatMessage('bot', resp); }, 1000 + Math.random()*800);
}

document.getElementById('chatInput').addEventListener('keypress', e => { if (e.key === 'Enter') sendChat(); });

/* ===== TOAST ===== */
function showToast(msg, type = 'info') {
  const existing = document.querySelectorAll('.toast-notif');
  existing.forEach(t => t.remove());
  const colors = { success:'74,232,138', warning:'232,200,74', error:'232,74,74', info:'74,158,255' };
  const c = colors[type] || colors.info;
  const t = document.createElement('div');
  t.className = 'toast-notif';
  t.style.cssText = `position:fixed;bottom:88px;left:50%;transform:translateX(-50%);z-index:9999;padding:12px 22px;border-radius:12px;font-family:'DM Sans',sans-serif;font-size:13px;background:rgba(${c},0.15);border:1px solid rgba(${c},0.3);color:#f0f2ff;backdrop-filter:blur(20px);white-space:nowrap;animation:toastIn 0.3s ease both;box-shadow:0 8px 30px rgba(0,0,0,0.3);`;
  t.textContent = msg;
  if (!document.getElementById('toastStyle')) {
    const s = document.createElement('style'); s.id = 'toastStyle';
    s.textContent = '@keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}';
    document.head.appendChild(s);
  }
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity='0'; t.style.transition='opacity 0.3s'; setTimeout(()=>t.remove(),300); }, 3000);
}

/* ===== SMART ALERTS ===== */
const smartAlerts = [
  { delay:5000, msg:'⏰ Boarding closes for SK-447 in 15 minutes. Proceed to Gate B14 now!', type:'warning' },
  { delay:12000, msg:'🛫 Flight SK-447 has begun pushback — doors are closed.', type:'info' },
  { delay:25000, msg:'🌡 Weather update: Smooth skies over JFK. Enjoy your flight!', type:'success' },
];

smartAlerts.forEach(alert => {
  setTimeout(() => {
    showToast(alert.msg, alert.type);
    const bannerText = document.getElementById('alertText');
    if (bannerText) bannerText.textContent = alert.msg;
  }, alert.delay);
});

/* ===== GLOBAL SEARCH ===== */
document.getElementById('globalSearch').addEventListener('input', function() {
  const q = this.value.toLowerCase();
  if (!q) return;
  const match = FLIGHTS.find(f => f.id.toLowerCase().includes(q) || f.from.toLowerCase().includes(q) || f.to.toLowerCase().includes(q));
  if (match) showToast(`Found: ${match.id} — ${match.from} → ${match.to} · ${match.status.toUpperCase()}`, 'info');
});
