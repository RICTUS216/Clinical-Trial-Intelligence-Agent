# 🩺 Clinical Trial Intelligence Agent

A high-fidelity, RAG-enabled clinical dashboard. This platform combines the power of **Groq LLM** and **Vectorize Hindsight** memory with a state-of-the-art "Anti-Gravity" Glassmorphism UI.

## 🚀 Key Features

- **🧠 Persistent Clinical Memory**: Integrated with **Hindsight API** (Memory Bank) for RAG (Retrieval-Augmented Generation) that remembers trial protocols across sessions.
- **⚡ Real-time Diagnostics**: Powered by **FastAPI** and **Groq**, providing instantaneous clinical insights and trial screening logic.
- **💎 Anti-Gravity Glass UI**: A visually stunning dashboard built with **Next.js 14**, **Tailwind CSS v4**, and **Framer Motion**.
- **🫧 Reactive Background**: A full-screen cytological particle system (Bubbles) with a **Repulsion Field** that reactively drifts away from the user's cursor.
- **❤️ Clinical Life Cycle**: A custom loading sequence featuring a beating heart ❤️ and a dynamic **ECG Pulse Wave** monitor.
- **🎨 Deep Customization**: Global theme switching (Light/Dark) with a custom accent color wheel that propagates across the entire interface.

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS v4, Framer Motion, Lucide Icons.
- **Backend**: FastAPI (Python), Groq LLM, Hindsight Vector Memory.
- **Tools**: Git, dotenv, standard clinical memory protocols.

## ⚙️ Setup & Installation

### Core Prerequisites
- Python 3.10+
- Node.js 18+
- API Keys: [Groq](https://console.groq.com/), [Vectorize Hindsight](https://vectorize.io/)

### 1. Backend Configuration
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```
Create a `.env` in the `backend` folder:
```env
GROQ_API_KEY=your_groq_key
HINDSIGHT_API_KEY=your_hindsight_key
```
Run the server:
```bash
uvicorn main:app --reload
```

### 2. Frontend Configuration
```bash
cd frontend
npm install
```
Create a `.env.local` in the `frontend` folder:
```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```
Run the dashboard:
```bash
npm run dev
```

## 📁 Repository Structure
- `/backend`: FastAPI server, clinical RAG logic, and memory retention.
- `/frontend`: Responsive glassmorphism dashboard and interactive background engine.

---
> [!IMPORTANT]
> This platform is a prototype built. Ensure API keys are kept secure and never committed to version control.

Created by **RICTUS216** 
