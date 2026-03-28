# ✈️ SkyTrack — Flight Intelligence Platform

A full-stack flight tracking, booking, and management system.

## 📁 Project Structure

```
skytrack/
├── login.html       — Login & Register page
├── login.css        — Login page styles
├── login.js         — Login/register logic
├── dashboard.html   — Main dashboard (all features)
├── dashboard.css    — Dashboard styles (1,000+ lines)
├── dashboard.js     — Dashboard logic (all interactivity)
└── app.py           — Python Flask REST API backend
```

## 🚀 Quick Start

### Frontend Only (No Backend Needed)
Simply open `login.html` in a browser. The demo uses sample data.
- **Login:** any email + any password → redirects to dashboard
- All dashboard features work with built-in demo data

### Full Stack (With Python Backend)

1. **Install dependencies:**
```bash
pip install flask flask-cors requests
```

2. **Start the server:**
```bash
cd skytrack
python app.py
```

3. **Open browser:**
```
http://localhost:5000
```

4. **Demo credentials:**
- Email: `alex@skytrack.io`
- Password: `password123`

## 🎯 Features

### Dashboard
- ✅ Welcome overview with next flight countdown
- ✅ Stats cards (total flights, miles, points, alerts)
- ✅ Upcoming flights with status badges

### My Flights
- ✅ All flights in card grid view
- ✅ Filter: All / Upcoming / Completed / Cancelled
- ✅ Cancel flight (with refund info)
- ✅ Reschedule flight
- ✅ Detailed flight info (gate, seat, meal, price)

### Book Flight
- ✅ Round trip / One Way / Multi-City selector
- ✅ Origin, destination, date, passengers, class
- ✅ Live search results with price comparison
- ✅ Instant booking simulation

### Live Map
- ✅ Real Leaflet.js world map
- ✅ Flight path polylines (your routes)
- ✅ Live flight position markers (150+ global flights)
- ✅ Airport markers with popups
- ✅ Color-coded (on-time/delayed/cancelled/your flights)

### Airport Map
- ✅ Terminal & gate layout for JFK, DXB, LHR, SIN
- ✅ Highlighted current gate
- ✅ Boarding gate indicators (animated glow)
- ✅ Airport amenities directory (food, spa, shops)

### In-Flight Meals
- ✅ 10 meal options with emoji visuals
- ✅ Filter by: Vegetarian, Vegan, Halal, Gluten-Free
- ✅ Select meal (clears previous selection)
- ✅ Toast confirmation

### Airport Lounges
- ✅ 4 lounge cards with full details
- ✅ Tier badges (Gold / Platinum)
- ✅ Amenities list, food & drink menu
- ✅ Hours and access button

### Smart Alerts
- ✅ 8 categorized alerts (critical/warning/info/success)
- ✅ Top banner with animated boarding alert
- ✅ Auto-rotating smart alerts (timed notifications)
- ✅ Alert types: Boarding, Delay, Gate Change, Check-in, Weather

### Risk Score System
- ✅ Composite risk score (0-100)
- ✅ Factor breakdown: Weather / Traffic / Delays / Crew
- ✅ Progress bars for each risk factor
- ✅ Per-flight risk table for all upcoming flights
- ✅ Mini gauge on dashboard
- ✅ Weather conditions along route

### AI Chatbot (SkyBot)
- ✅ Context-aware responses (knows your flights)
- ✅ Boarding info, gate directions
- ✅ Delay status, weather, risk score
- ✅ Meal help, lounge access
- ✅ Points/miles balance
- ✅ Cancel/reschedule guidance
- ✅ Typing animation
- ✅ Floating FAB button with badge

## 🔌 API Endpoints (Python Backend)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Authenticate user |
| POST | `/api/auth/register` | Register new user |
| GET | `/api/flights` | Get user's flights |
| GET | `/api/flights/:id` | Get specific flight |
| POST | `/api/flights/search` | Search available flights |
| POST | `/api/flights/:id/cancel` | Cancel a flight |
| POST | `/api/flights/:id/reschedule` | Reschedule a flight |
| GET | `/api/risk/:flightId` | Get risk score |
| POST | `/api/risk/route` | Get route risk analysis |
| GET | `/api/alerts` | Get user alerts |
| POST | `/api/alerts` | Create new alert |
| GET | `/api/meals` | Get meal catalog |
| POST | `/api/meals/select` | Select in-flight meal |
| GET | `/api/lounges` | Get airport lounges |
| POST | `/api/lounges/:id/access` | Request lounge access |
| GET | `/api/airport/:code` | Get airport info |
| GET | `/api/track/:flightId` | Real-time flight tracking |
| POST | `/api/chat` | AI chatbot response |
| GET | `/api/health` | API health check |

## 🛠 Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Maps:** Leaflet.js (OpenStreetMap)
- **Backend:** Python + Flask + Flask-CORS
- **Fonts:** Syne (headings) + DM Sans (body)
- **Design:** Dark luxury aviation theme

## 📱 Responsive
- Desktop: Full sidebar + all panels
- Tablet: Collapsed sidebar
- Mobile: Menu toggle, single column layout
