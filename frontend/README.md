# 🚀 AI System Design Interview Simulator

An AI-powered platform that simulates real-world system design interviews — guiding you step-by-step from requirements to architecture, with **visual diagrams generated in real time**.

---

## ✨ Features

* 🧠 AI interviewer (like a real FAANG interview)
* 📊 Real-time architecture generation (Mermaid diagrams)
* 💬 Interactive chat-based system design flow
* ⚡ Covers requirements → scale → architecture → deep dive
* 🎯 Designed for interview preparation
* 🔒 Secure backend (no API key exposure)

---

## 🎥 Demo

![Demo](screenshots/demo.gif)

---

## 🏗️ Example Flow: "Design Uber"

* Define functional requirements
* Set non-functional requirements
* Estimate scale
* Break into microservices
* Generate architecture diagram
* Deep dive into components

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
* **Diagrams:** Mermaid.js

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

## 👨‍💻 Author

**Gourav Mittal**
AI-Augmented Full Stack Developer

* GitHub: https://github.com/gouravmit
* LinkedIn: https://www.linkedin.com/in/gourav-mittal-963625138

---

## ⭐ Why This Project Stands Out

* Simulates real system design interviews
* Combines AI + system design + full-stack
* Generates visual architecture (rare feature)
* Demonstrates production-level thinking

---

## 📌 Future Improvements

* 📈 Scoring system for answers
* 💾 Save interview sessions
* 🧩 Editable diagrams
* 🌍 Multi-system scenarios

---
