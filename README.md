# 🚀 AI System Design Interview Simulator

> Practice system design interviews like a real FAANG interview — powered by AI, with real-time architecture diagrams.

---

## 🎥 Demo

Watch the project in action 👇

[![Watch Demo](https://cdn.loom.com/sessions/thumbnails/140974c0912c4ecbac5aa025f4cb3f79-with-play.gif)](https://www.loom.com/share/140974c0912c4ecbac5aa025f4cb3f79)

---

## ✨ Features

* 🧠 AI interviewer simulating real system design interviews
* 📊 Generates architecture diagrams in real time (Mermaid.js)
* 💬 Interactive chat-based interview flow
* ⚡ Covers full process: requirements → scale → architecture → deep dive
* 🎯 Designed for interview preparation (not just demo UI)
* 🔒 Secure backend (API keys never exposed)

---

## 🏗️ Example Flow — “Design Uber”

* Define functional requirements
* Set non-functional requirements
* Estimate scale
* Break system into microservices
* Generate architecture diagram
* Deep dive into system components

---

## 🧱 Sample Architecture Output

```mermaid
graph TD
User --> APIGateway
APIGateway --> RideService
RideService --> MatchingService
MatchingService --> LocationService
MatchingService --> NotificationService
RideService --> Database
```

---

## 🛠️ Tech Stack

* **Frontend:** React + Vite
* **Backend:** FastAPI
* **AI:** Gemini API
* **Visualization:** Mermaid.js

---

## 🚀 Run Locally

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

---

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🔐 Environment Variables

Create a `.env` file inside `backend/`:

```env
GEMINI_API_KEY=your_api_key_here
```

> ⚠️ Never commit `.env` to GitHub

---

## 📁 Project Structure

```
AI-System-Design-Interview-Simulator/
│
├── backend/
├── frontend/
├── screenshots/
├── README.md
└── .gitignore
```

---

## ⭐ Why This Project Stands Out

* Goes beyond CRUD apps — simulates real interview thinking
* Combines AI + system design + full-stack engineering
* Generates visual architecture dynamically (rare feature)
* Demonstrates production-level architecture understanding

---

## 📌 Future Improvements

* 📈 Scoring system for interview answers
* 💾 Save & review past interview sessions
* 🧩 Editable architecture diagrams
* 🌍 Multiple system design scenarios

---

## 👨‍💻 Author

**Gourav Mittal**
AI-Augmented Full Stack Developer

* GitHub: https://github.com/gouravmit
* LinkedIn: https://www.linkedin.com/in/gourav-mittal-963625138

---

⭐ If you found this project interesting, feel free to star it!
