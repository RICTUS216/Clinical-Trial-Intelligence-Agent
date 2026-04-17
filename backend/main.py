import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from groq import Groq
from hindsight_client import Hindsight

# 1. Load environment variables
load_dotenv()

app = FastAPI(title="Clinical Trial Intelligence AI")

# 2. Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Initialize Clients
groq_client = Groq(api_key=os.getenv("GROQ_API_KEY"))
hindsight = Hindsight(
    base_url="https://api.hindsight.vectorize.io",  # <-- Notice the "api." added here!
    api_key=os.getenv("HINDSIGHT_API_KEY")
)

# Matches your Dashboard ID exactly
MEMORY_BANK = "CTA-2024"

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

@app.get("/")
def root():
    return {"status": "Clinical Trial Intelligence API is online"}

# CRITICAL FIX: Removed 'async' from this definition to prevent event loop crashes
@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    try:
        user_message = request.message

        # --- STEP 1: RECALL ---
        try:
            # Removed the 'limit' argument that was causing the crash
            context_results = hindsight.recall(
                bank_id=MEMORY_BANK, 
                query=user_message
            )
            
            if context_results:
                context_text = "\n".join([f"- {res.text}" for res in context_results])
                print(f"\n✅ DEBUG: Hindsight Found Context:\n{context_text}\n")
            else:
                context_text = "No specific trial rules found in memory."
                print("\n⚠️ DEBUG: Hindsight returned 0 results for this query.\n")
                
        except Exception as e:
            print(f"\n❌ Hindsight Recall Error: {e}\n")
            context_text = "Context unavailable."

        # --- STEP 2: PROMPT ---
        system_prompt = f"""You are an elite Clinical Trial Intelligence Expert.
        
Your medical decisions are STRICTLY GROUNDED in the RECALLED CONTEXT provided below. 
If the context contains trial protocols or exclusion criteria, they are the absolute law.

---
RECALLED TRIAL CONTEXT (From Hindsight CTA-2024 Bank):
{context_text}
---

MISSION RULES:
- If the context says 'aged 90 and above' and the user asks about someone younger, you MUST reject the patient.
- If the context says 'hypertension' is an exclusion, and the patient takes Lisinopril, you MUST reject the patient.
- Be definitive, professional, and cite the protocol rule you are using.
"""

        # --- STEP 3: GENERATE ---
        completion = groq_client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_message}
            ],
            temperature=0.1, 
            max_tokens=1024
        )
        
        agent_response = completion.choices[0].message.content

        # --- STEP 4: RETAIN ---
        try:
            hindsight.retain(
                bank_id=MEMORY_BANK,
                content=f"User Query: {user_message} | Agent Decision: {agent_response}"
            )
            print("✅ DEBUG: Interaction successfully saved to Hindsight memory.")
        except Exception as e:
            print(f"❌ Hindsight Retention Error: {e}")

        return ChatResponse(response=agent_response)

    except Exception as e:
        print(f"Critical Backend Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)