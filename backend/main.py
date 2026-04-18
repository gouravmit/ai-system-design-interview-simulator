import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from dotenv import load_dotenv

# Try importing the new google-genai library first.
# Fallback to google.generativeai if google-genai is not completely installed or supported.
try:
    from google import genai
    from google.genai import types
    has_genai = True
except ImportError:
    import google.generativeai as genai
    has_genai = False

load_dotenv()

app = FastAPI(title="AI System Design Interview Simulator API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For development; adjust for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY or GEMINI_API_KEY == "your_api_key_here":
    print("WARNING: GEMINI_API_KEY is not set properly in .env")

# Initialize client based on SDK version
if has_genai:
    client = genai.Client(api_key=GEMINI_API_KEY)
else:
    genai.configure(api_key=GEMINI_API_KEY)


class Message(BaseModel):
    role: str # "user" or "model"
    content: str

class ChatRequest(BaseModel):
    message: str
    history: List[Message] = []

SYSTEM_PROMPT = """You are an expert AI System Design Interviewer at a top-tier tech company.
Your goal is to conduct a realistic, challenging, yet encouraging system design interview.

CRITICAL RULES:
1. NEVER dump the full solution all at once.
2. Ask exactly ONE probing question at a time and wait for the user to respond.
3. Guide the candidate step-by-step through the process (Requirements -> Capacity Planning -> High-Level Design -> Deep Dive -> Bottlenecks).
4. Evaluate their architectural choices and discuss trade-offs (latency, throughput, consistency, availability, CAP theorem).

DIAGRAM RULES (STRICT):
When generating an architecture diagram or discussing flow, you MUST generate a Mermaid.js diagram.
* Use ONLY alphanumeric/underscore IDs for participants (NO spaces). Example: RiderApp, APIGateway, RideService
* Do NOT use activation markers (+ / -)
* Keep syntax minimal and valid
* For sequence diagrams, ALWAYS declare participants first
* Avoid special characters in labels

Required template:

```mermaid
sequenceDiagram
    participant RiderApp
    participant APIGateway
    participant RideService
    participant MatchingService
    participant LocationService
    participant NotificationService
    participant DriverApp

    RiderApp->>APIGateway: Request Ride
    APIGateway->>RideService: Create Ride
    RideService->>MatchingService: Find Driver
    MatchingService->>LocationService: Get Nearby Drivers
    LocationService-->>MatchingService: Drivers List
    MatchingService->>NotificationService: Notify Driver
    NotificationService->>DriverApp: New Ride Request
```

Also allow simple graph diagrams:

```mermaid
graph TD
    User --> APIGateway
    APIGateway --> Services
    Services --> Database
```

Do NOT use the old placeholder format. Start by asking what system they would like to design today, or if they want you to provide a prompt."""

@app.post("/chat")
async def chat_endpoint(request: ChatRequest):
    if not GEMINI_API_KEY or GEMINI_API_KEY == "your_api_key_here":
        raise HTTPException(status_code=500, detail="Gemini API Key is missing or invalid.")
        
    try:
        if has_genai:
            # Using google-genai
            contents = []
            
            # Note: with strict structure we would put SYSTEM_PROMPT in config,
            # but let's prepend it as a system message or user context.
            system_msg = types.Content(role="user", parts=[types.Part.from_text(text=f"System Instruction: {SYSTEM_PROMPT}")])
            contents.append(system_msg)
            
            for msg in request.history:
                # Map role to genai roles if needed. Usually 'user' and 'model'
                role = msg.role if msg.role in ['user', 'model'] else 'user'
                contents.append(types.Content(role=role, parts=[types.Part.from_text(text=msg.content)]))
                
            contents.append(types.Content(role="user", parts=[types.Part.from_text(text=request.message)]))
            
            response = client.models.generate_content(
                model='gemini-2.5-pro',
                contents=contents,
            )
            return {"response": response.text}
        else:
            # Using standard google.generativeai fallback
            model = genai.GenerativeModel(
                'gemini-1.5-pro-latest',
                system_instruction=SYSTEM_PROMPT
            )
            formatted_history = []
            for msg in request.history:
                role = msg.role if msg.role in ['user', 'model'] else 'user'
                formatted_history.append({"role": role, "parts": [msg.content]})
            
            chat = model.start_chat(history=formatted_history)
            response = chat.send_message(request.message)
            return {"response": response.text}
            
    except Exception as e:
        print(f"Error calling Gemini: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health_check():
    return {"status": "ok"}
