"""
SkyTrack Backend API - Flask Server
Run: pip install flask flask-cors requests && python app.py
"""

from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from datetime import datetime, timedelta
import random, json, os, hashlib, time

app = Flask(__name__, static_folder='.')
CORS(app)

# ============================================================
# IN-MEMORY DATA STORE (Replace with PostgreSQL/MongoDB in prod)
# ============================================================

USERS = {
    "alex@skytrack.io": {
        "id": "u001", "name": "Alex Chen", "email": "alex@skytrack.io",
        "password": hashlib.sha256("password123".encode()).hexdigest(),
        "tier": "gold", "points": 18400, "created": "2023-01-15"
    }
}

FLIGHTS_DB = [
    {"id":"SK-447","airline":"SkyAir","from":"JFK","fromCity":"New York","to":"DXB","toCity":"Dubai",
     "dep":"22:45","arr":"18:30+1","date":"2025-06-15","duration":"12h 45m","status":"boarding",
     "gate":"B14","terminal":"T2","seat":"14A","class":"Business","price":1240,"user":"u001"},
    {"id":"EK-512","airline":"Emirates","from":"DXB","fromCity":"Dubai","to":"SIN","toCity":"Singapore",
     "dep":"09:20","arr":"21:05","date":"2025-06-22","duration":"7h 45m","status":"ontime",
     "gate":"A22","terminal":"T3","seat":"32C","class":"Economy","price":680,"user":"u001"},
    {"id":"QF-002","airline":"Qantas","from":"SYD","fromCity":"Sydney","to":"JFK","toCity":"New York",
     "dep":"16:55","arr":"22:10","date":"2025-07-05","duration":"17h 15m","status":"delayed",
     "gate":"D18","terminal":"T1","seat":"22A","class":"Economy","price":1100,
     "delayMinutes":45,"delayReason":"Crew availability","user":"u001"},
]

ALERTS_DB = [
    {"id":"a1","type":"critical","title":"Boarding Now: SK-447","flight":"SK-447",
     "desc":"Boarding has commenced at Gate B14, Terminal 2. Boarding closes in 18 minutes.",
     "time":datetime.now().isoformat()},
    {"id":"a2","type":"warning","title":"Weather Advisory: DXB Route","flight":"SK-447",
     "desc":"Moderate turbulence expected FL320-FL380 over Arabian Gulf.",
     "time":(datetime.now()-timedelta(minutes=15)).isoformat()},
]

RISK_DATA = {
    "SK-447": {"score": 42, "level": "Low-Moderate", "weather": 35, "traffic": 55, "delays": 20, "crew": 10},
    "EK-512": {"score": 18, "level": "Low", "weather": 15, "traffic": 20, "delays": 18, "crew": 5},
    "QF-002": {"score": 68, "level": "Moderate", "weather": 45, "traffic": 75, "delays": 80, "crew": 60},
}

SESSIONS = {}

# ============================================================
# STATIC FILES
# ============================================================

@app.route('/')
def index():
    return send_from_directory('.', 'login.html')

@app.route('/<path:filename>')
def static_files(filename):
    return send_from_directory('.', filename)

# ============================================================
# AUTH ENDPOINTS
# ============================================================

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email', '').lower()
    password = hashlib.sha256(data.get('password', '').encode()).hexdigest()
    
    user = USERS.get(email)
    if not user or user['password'] != password:
        return jsonify({"error": "Invalid email or password"}), 401
    
    session_token = hashlib.sha256(f"{email}{time.time()}".encode()).hexdigest()
    SESSIONS[session_token] = user['id']
    
    return jsonify({
        "success": True,
        "token": session_token,
        "user": {
            "id": user['id'],
            "name": user['name'],
            "email": user['email'],
            "tier": user['tier'],
            "points": user['points']
        }
    })

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.json
    email = data.get('email', '').lower()
    
    if email in USERS:
        return jsonify({"error": "Email already registered"}), 409
    
    user_id = f"u{len(USERS)+1:03d}"
    USERS[email] = {
        "id": user_id,
        "name": f"{data.get('firstName','')} {data.get('lastName','')}".strip(),
        "email": email,
        "password": hashlib.sha256(data.get('password','').encode()).hexdigest(),
        "tier": "standard",
        "points": 500,
        "created": datetime.now().isoformat()
    }
    return jsonify({"success": True, "message": "Account created successfully"})

@app.route('/api/auth/logout', methods=['POST'])
def logout():
    token = request.headers.get('Authorization','').replace('Bearer ','')
    SESSIONS.pop(token, None)
    return jsonify({"success": True})

# ============================================================
# FLIGHTS ENDPOINTS
# ============================================================

@app.route('/api/flights', methods=['GET'])
def get_flights():
    user_id = get_user_from_token(request)
    status_filter = request.args.get('status')
    
    flights = [f for f in FLIGHTS_DB if f.get('user') == user_id or user_id is None]
    if status_filter:
        flights = [f for f in flights if f['status'] == status_filter]
    
    return jsonify({"flights": flights, "count": len(flights)})

@app.route('/api/flights/<flight_id>', methods=['GET'])
def get_flight(flight_id):
    flight = next((f for f in FLIGHTS_DB if f['id'] == flight_id), None)
    if not flight:
        return jsonify({"error": "Flight not found"}), 404
    return jsonify(flight)

@app.route('/api/flights/<flight_id>/cancel', methods=['POST'])
def cancel_flight(flight_id):
    flight = next((f for f in FLIGHTS_DB if f['id'] == flight_id), None)
    if not flight:
        return jsonify({"error": "Flight not found"}), 404
    
    if flight['status'] == 'completed':
        return jsonify({"error": "Cannot cancel completed flight"}), 400
    
    data = request.json or {}
    flight['status'] = 'cancelled'
    flight['cancelReason'] = data.get('reason', 'Cancelled by passenger')
    flight['cancelledAt'] = datetime.now().isoformat()
    
    refund_amount = calculate_refund(flight)
    return jsonify({
        "success": True,
        "message": f"Flight {flight_id} cancelled successfully",
        "refundAmount": refund_amount,
        "refundTimeline": "5-10 business days"
    })

@app.route('/api/flights/<flight_id>/reschedule', methods=['POST'])
def reschedule_flight(flight_id):
    flight = next((f for f in FLIGHTS_DB if f['id'] == flight_id), None)
    if not flight:
        return jsonify({"error": "Flight not found"}), 404
    
    data = request.json or {}
    new_date = data.get('newDate')
    
    if new_date:
        flight['date'] = new_date
        flight['status'] = 'ontime'
        return jsonify({
            "success": True,
            "message": f"Flight rescheduled to {new_date}",
            "flight": flight
        })
    
    return jsonify({"error": "New date required"}), 400

@app.route('/api/flights/search', methods=['POST'])
def search_flights():
    data = request.json or {}
    from_code = data.get('from', 'JFK')
    to_code = data.get('to', 'DXB')
    date = data.get('date', '')
    flight_class = data.get('class', 'Economy')
    passengers = data.get('passengers', 1)
    
    airlines = ['Emirates','British Airways','Qatar Airways','Air India','Etihad','United']
    results = []
    
    for i, airline in enumerate(airlines):
        base_price = random.randint(500, 1800)
        dep_hour = random.randint(5, 22)
        dep_min = random.choice([0, 15, 30, 45])
        duration_h = random.randint(8, 16)
        duration_m = random.choice([0, 15, 30, 45])
        
        results.append({
            "flightNum": f"{airline[:2].upper()}-{random.randint(100,999)}",
            "airline": airline,
            "from": from_code,
            "to": to_code,
            "departure": f"{dep_hour:02d}:{dep_min:02d}",
            "arrival": f"{(dep_hour+duration_h)%24:02d}:{dep_min:02d}",
            "duration": f"{duration_h}h {duration_m}m",
            "stops": "Non-stop" if random.random() > 0.4 else f"{random.randint(1,2)} stop(s)",
            "price": base_price * passengers,
            "pricePerPerson": base_price,
            "class": flight_class,
            "seatsLeft": random.randint(1, 30),
            "score": round(random.uniform(7.0, 9.8), 1)
        })
    
    results.sort(key=lambda x: x['price'])
    return jsonify({"results": results, "count": len(results)})

# ============================================================
# RISK SCORE ENDPOINTS
# ============================================================

@app.route('/api/risk/<flight_id>', methods=['GET'])
def get_risk(flight_id):
    risk = RISK_DATA.get(flight_id)
    if not risk:
        base = random.randint(10, 80)
        risk = {
            "score": base,
            "level": risk_level(base),
            "weather": random.randint(5, 60),
            "traffic": random.randint(10, 80),
            "delays": random.randint(5, 70),
            "crew": random.randint(0, 30)
        }
    
    risk['flightId'] = flight_id
    risk['updatedAt'] = datetime.now().isoformat()
    risk['recommendations'] = get_risk_recommendations(risk)
    return jsonify(risk)

@app.route('/api/risk/route', methods=['POST'])
def get_route_risk():
    data = request.json or {}
    from_code = data.get('from', 'JFK')
    to_code = data.get('to', 'DXB')
    
    weather_risk = random.randint(5, 70)
    traffic_risk = random.randint(10, 75)
    
    composite = int((weather_risk * 0.4) + (traffic_risk * 0.35) + random.randint(5,30) * 0.25)
    
    return jsonify({
        "route": f"{from_code} → {to_code}",
        "compositeScore": composite,
        "level": risk_level(composite),
        "weatherRisk": weather_risk,
        "trafficRisk": traffic_risk,
        "historicalDelayRate": f"{random.randint(5,25)}%",
        "avgDelay": f"{random.randint(5,45)} minutes",
        "conditions": [
            f"{'Moderate' if weather_risk>40 else 'Light'} turbulence possible at FL{'320-380' if weather_risk>40 else '280-320'}",
            f"Airport congestion: {'High' if traffic_risk>60 else 'Normal'}",
            f"Runway status: {'Normal operations' if traffic_risk<70 else 'Minor delays expected'}"
        ]
    })

# ============================================================
# ALERTS ENDPOINTS
# ============================================================

@app.route('/api/alerts', methods=['GET'])
def get_alerts():
    user_id = get_user_from_token(request)
    return jsonify({"alerts": ALERTS_DB, "unread": len([a for a in ALERTS_DB if a['type'] in ['critical','warning']])})

@app.route('/api/alerts', methods=['POST'])
def create_alert():
    data = request.json or {}
    alert = {
        "id": f"a{len(ALERTS_DB)+1}",
        "type": data.get('type', 'info'),
        "title": data.get('title', 'Alert'),
        "flight": data.get('flight'),
        "desc": data.get('desc', ''),
        "time": datetime.now().isoformat()
    }
    ALERTS_DB.insert(0, alert)
    return jsonify({"success": True, "alert": alert}), 201

# ============================================================
# MEALS ENDPOINTS
# ============================================================

MEALS_CATALOG = [
    {"id":1,"name":"Grilled Atlantic Salmon","emoji":"🍣","tags":["Gluten-Free","Halal"],"calories":520,"price":0},
    {"id":2,"name":"Chicken Tikka Masala","emoji":"🍛","tags":["Halal","Spicy"],"calories":680,"price":0},
    {"id":3,"name":"Vegan Buddha Bowl","emoji":"🥗","tags":["Vegan","Gluten-Free"],"calories":420,"price":0},
    {"id":4,"name":"Beef Wellington","emoji":"🥩","tags":["Premium"],"calories":780,"price":25},
    {"id":5,"name":"Mediterranean Pasta","emoji":"🍝","tags":["Vegetarian"],"calories":610,"price":0},
    {"id":6,"name":"Japanese Bento Box","emoji":"🍱","tags":["Gluten-Free"],"calories":540,"price":0},
    {"id":7,"name":"Garden Fresh Salad","emoji":"🥬","tags":["Vegan","Light"],"calories":180,"price":0},
    {"id":8,"name":"Lamb Rack with Herbs","emoji":"🍖","tags":["Halal","Premium"],"calories":720,"price":20},
]

@app.route('/api/meals', methods=['GET'])
def get_meals():
    diet = request.args.get('diet')
    meals = MEALS_CATALOG
    if diet:
        meals = [m for m in meals if any(diet.lower() in t.lower() for t in m['tags'])]
    return jsonify({"meals": meals})

@app.route('/api/meals/select', methods=['POST'])
def select_meal():
    data = request.json or {}
    flight_id = data.get('flightId')
    meal_id = data.get('mealId')
    passenger_name = data.get('passenger', 'Passenger 1')
    
    meal = next((m for m in MEALS_CATALOG if m['id'] == meal_id), None)
    if not meal:
        return jsonify({"error": "Meal not found"}), 404
    
    return jsonify({
        "success": True,
        "confirmation": f"MEAL-{flight_id}-{meal_id}-{random.randint(1000,9999)}",
        "message": f"'{meal['name']}' selected for {passenger_name} on {flight_id}",
        "meal": meal
    })

# ============================================================
# LOUNGE ENDPOINTS
# ============================================================

LOUNGES_DATA = [
    {"id":"l1","name":"SkyTrack Platinum Lounge","terminal":"T2","level":3,"tier":"platinum",
     "hours":"05:00-23:59","wifi":True,"shower":True,"restaurant":True,"bar":True,
     "capacity":200,"currentOccupancy":random.randint(50,150)},
    {"id":"l2","name":"SkyTrack Gold Lounge","terminal":"T4","level":2,"tier":"gold",
     "hours":"06:00-22:00","wifi":True,"shower":True,"restaurant":False,"bar":True,
     "capacity":150,"currentOccupancy":random.randint(30,100)},
]

@app.route('/api/lounges', methods=['GET'])
def get_lounges():
    airport = request.args.get('airport', 'JFK')
    return jsonify({"lounges": LOUNGES_DATA, "airport": airport})

@app.route('/api/lounges/<lounge_id>/access', methods=['POST'])
def lounge_access(lounge_id):
    lounge = next((l for l in LOUNGES_DATA if l['id'] == lounge_id), None)
    if not lounge:
        return jsonify({"error": "Lounge not found"}), 404
    
    return jsonify({
        "success": True,
        "accessCode": f"LNG-{random.randint(100000,999999)}",
        "lounge": lounge['name'],
        "validUntil": (datetime.now() + timedelta(hours=3)).isoformat(),
        "currentOccupancy": lounge['currentOccupancy'],
        "capacity": lounge['capacity'],
        "waitTime": "No wait" if lounge['currentOccupancy'] < lounge['capacity'] * 0.8 else "~15 min wait"
    })

# ============================================================
# AIRPORT MAP ENDPOINT
# ============================================================

@app.route('/api/airport/<airport_code>', methods=['GET'])
def get_airport(airport_code):
    airports = {
        "JFK": {"name":"John F. Kennedy International","city":"New York","country":"USA",
                "terminals":4,"gates":128,"runways":4,"timezone":"America/New_York"},
        "DXB": {"name":"Dubai International","city":"Dubai","country":"UAE",
                "terminals":3,"gates":158,"runways":2,"timezone":"Asia/Dubai"},
        "LHR": {"name":"London Heathrow","city":"London","country":"UK",
                "terminals":4,"gates":115,"runways":2,"timezone":"Europe/London"},
        "SIN": {"name":"Singapore Changi","city":"Singapore","country":"SG",
                "terminals":3,"gates":82,"runways":2,"timezone":"Asia/Singapore"},
    }
    airport = airports.get(airport_code.upper())
    if not airport:
        return jsonify({"error": "Airport not found"}), 404
    airport['code'] = airport_code.upper()
    return jsonify(airport)

# ============================================================
# LIVE FLIGHT TRACKING (simulated)
# ============================================================

@app.route('/api/track/<flight_id>', methods=['GET'])
def track_flight(flight_id):
    flight = next((f for f in FLIGHTS_DB if f['id'] == flight_id), None)
    if not flight:
        return jsonify({"error": "Flight not found"}), 404
    
    positions = {
        "SK-447": {"lat": 40.6413 + random.uniform(-0.5, 0.5), "lon": -73.7781 + random.uniform(-0.5, 0.5),
                   "altitude": 38000, "speed": 550, "heading": 65, "progress": 15},
        "EK-512": {"lat": 25.2532 + random.uniform(-0.5, 0.5), "lon": 55.3657 + random.uniform(-0.5, 0.5),
                   "altitude": 0, "speed": 0, "heading": 0, "progress": 0},
    }
    
    pos = positions.get(flight_id, {"lat": 0, "lon": 0, "altitude": 0, "speed": 0, "heading": 0, "progress": 0})
    
    return jsonify({
        "flightId": flight_id,
        "status": flight['status'],
        "position": pos,
        "departure": flight['from'],
        "arrival": flight['to'],
        "scheduledDep": flight['dep'],
        "estimatedArr": flight['arr'],
        "updatedAt": datetime.now().isoformat()
    })

# ============================================================
# CHATBOT ENDPOINT
# ============================================================

@app.route('/api/chat', methods=['POST'])
def chatbot():
    data = request.json or {}
    message = data.get('message', '').lower()
    user_id = get_user_from_token(request) or 'u001'
    
    response = generate_chat_response(message, user_id)
    
    return jsonify({
        "response": response,
        "timestamp": datetime.now().isoformat(),
        "sessionId": f"chat-{user_id}"
    })

def generate_chat_response(message, user_id):
    user_flights = [f for f in FLIGHTS_DB if f.get('user') == user_id]
    next_flight = next((f for f in user_flights if f['status'] in ['boarding','ontime','delayed']), None)
    
    if 'board' in message or 'gate' in message:
        if next_flight:
            return f"Your flight {next_flight['id']} is {'currently BOARDING' if next_flight['status']=='boarding' else 'departing'} from Gate {next_flight['gate']}, {next_flight['terminal']}. {'Hurry — boarding is in progress!' if next_flight['status']=='boarding' else ''}"
    elif 'delay' in message:
        delayed = [f for f in user_flights if f['status'] == 'delayed']
        if delayed:
            f = delayed[0]
            return f"Flight {f['id']} is delayed by {f.get('delayMinutes',45)} minutes. Reason: {f.get('delayReason','Operational')}. New estimated departure has been updated."
        return "Good news — none of your upcoming flights are currently delayed! ✅"
    elif 'weather' in message:
        return "Current route analysis: 🌤 Clear at JFK → ⛅ Clouds over Atlantic → 🌬 Moderate turbulence FL320-380 over Arabian Gulf → ☀️ Clear at DXB (38°C). Turbulence advisory in effect for 90-minute window."
    elif 'meal' in message or 'food' in message:
        return "You can pre-select your in-flight meal up to 24 hours before departure. Your current selection for SK-447 is Grilled Atlantic Salmon 🍣. Want to change it?"
    elif 'lounge' in message:
        return "As a Gold Member, you have access to the SkyTrack Gold Lounge in Terminal 4, Level 2. Open 06:00-22:00. Current occupancy: 67%. Enjoy complimentary buffet and bar! 🥂"
    elif 'cancel' in message:
        return "I can help you cancel a flight. Please note: cancellations within 24h of departure may incur fees. Which flight would you like to cancel? Type the flight number (e.g., SK-447)."
    elif 'reschedule' in message:
        return "To reschedule, I'll need your preferred new dates. I can pull up alternative flights on the same route. Which flight and what dates work for you?"
    elif 'points' in message or 'miles' in message:
        return "Your SkyMiles balance: **18,400 points** (Gold Status 🌟). You need 31,600 more points for Platinum. Your next flight SK-447 will earn ~3,200 miles!"
    elif 'risk' in message:
        return "Current risk scores: SK-447 (42/100 - Low-Moderate 🟡), EK-512 (18/100 - Low 🟢), QF-002 (68/100 - Moderate 🟠). Main concern is QF-002's crew delay history."
    elif 'help' in message or 'hi' in message or 'hello' in message:
        return "Hello! I'm SkyBot, your AI flight assistant. I can help you with:\n✈️ Flight status & boarding\n🍽️ Meal selection\n🛋️ Lounge access\n⚠️ Delay alerts\n🗺️ Airport directions\n📊 Risk scores\n🎫 Booking & cancellation\n\nWhat do you need?"
    else:
        if next_flight:
            return f"I'm here to help! Your nearest flight is {next_flight['id']} ({next_flight['from']}→{next_flight['to']}) with status: {next_flight['status'].upper()}. Ask me about boarding, delays, meals, lounges, or risk scores!"
        return "I'm SkyBot, your aviation assistant! Ask me about your flights, meals, lounges, delays, or risk scores. How can I help?"

# ============================================================
# HELPER FUNCTIONS
# ============================================================

def get_user_from_token(req):
    token = req.headers.get('Authorization', '').replace('Bearer ', '')
    return SESSIONS.get(token)

def calculate_refund(flight):
    price = flight.get('price', 0)
    status = flight.get('status', '')
    if status == 'cancelled':
        return 0  # Already cancelled
    return round(price * 0.8, 2)  # 80% refund policy

def risk_level(score):
    if score < 25: return "Low"
    elif score < 50: return "Low-Moderate"
    elif score < 70: return "Moderate"
    elif score < 85: return "High"
    else: return "Critical"

def get_risk_recommendations(risk):
    recs = []
    if risk.get('weather', 0) > 50:
        recs.append("Consider window seat for better visibility of conditions")
        recs.append("Keep seatbelt fastened throughout flight")
    if risk.get('traffic', 0) > 60:
        recs.append("Arrive at gate 30 min early due to congestion")
    if risk.get('delays', 0) > 60:
        recs.append("Allow buffer time for connecting flights")
        recs.append("Monitor alerts for schedule updates")
    if not recs:
        recs.append("No special precautions needed — smooth journey expected!")
    return recs

# ============================================================
# HEALTH CHECK
# ============================================================

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({
        "status": "healthy",
        "version": "1.0.0",
        "service": "SkyTrack API",
        "timestamp": datetime.now().isoformat(),
        "endpoints": {
            "auth": ["/api/auth/login", "/api/auth/register", "/api/auth/logout"],
            "flights": ["/api/flights", "/api/flights/<id>", "/api/flights/search", "/api/flights/<id>/cancel", "/api/flights/<id>/reschedule"],
            "risk": ["/api/risk/<flight_id>", "/api/risk/route"],
            "alerts": ["/api/alerts"],
            "meals": ["/api/meals", "/api/meals/select"],
            "lounges": ["/api/lounges", "/api/lounges/<id>/access"],
            "airport": ["/api/airport/<code>"],
            "track": ["/api/track/<flight_id>"],
            "chat": ["/api/chat"]
        }
    })

if __name__ == '__main__':
    print("🛫 SkyTrack Backend Starting...")
    print("📡 API available at http://localhost:5000")
    print("🌐 Dashboard at http://localhost:5000/dashboard.html")
    print("🔐 Login at http://localhost:5000")
    print("💡 Default login: alex@skytrack.io / password123")
    app.run(debug=True, host='0.0.0.0', port=5000)
