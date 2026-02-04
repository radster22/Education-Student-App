# Basic LLM Chatbot (Ollama / Llama2)

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

import requests
import json
from rag_pipeline import embedder, index, docs, np

# ---- CONFIG ----
OLLAMA_URL = "http://127.0.0.1:11434/api/chat"  # ✅ works locally
MODEL = "llama2"  # name of the model you've pulled with Ollama

# NOTE: When you move to OpenAI API instead of Ollama,
# uncomment and replace this section:
# from openai import OpenAI
# client = OpenAI(api_key="ENTER_YOUR_API_KEY")  # TODO

app = FastAPI(title="EduConnect LLM Middleware")

# Allow frontend to communicate
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:8000/chat", "http://localhost:3000", "http://127.0.0.1:11434/api/chat"],  # TODO: restrict to your web app domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



# ------------- MODELS -------------

class ChatRequest(BaseModel):
    query: str
    history: list = []  # optional

class ChatResponse(BaseModel):
    reply: str

# We'll simulate one query at a time here.

def chat_with_llama(prompt, chat_history=None):
    """Send message to local Ollama API."""
    if chat_history is None:
        chat_history = []

    if not any(msg["role"] == "system" for msg in chat_history):
        chat_history.insert(0, {
            "role": "system",
            "content": "You are a friendly and knowledgeable tutor who explains concepts clearly and asks short guiding questions."
        })

    chat_history.append({"role": "user", "content": prompt})
    
    max_history_length = 6
    chat_history = chat_history[-max_history_length:]

    response = requests.post(
        OLLAMA_URL,
        json={"model": MODEL, "messages": chat_history, "stream": False}, # stream=True for streaming real-time
    )
    # NOTE gives json output: print(f"raw response text: {response.text}")

    if response.status_code != 200:
        raise Exception(f"Ollama error: {response.text}")

    message = response.json()["message"]["content"]
    chat_history.append({"role": "assistant", "content": message})

    return message, chat_history

def retrieve_relevant_chunks(query, top_k=2):
    query_embedding = embedder.encode([query])
    D, I = index.search(np.array(query_embedding), top_k)
    # use D for distances or scores to give a baseline threshold if needed
    return [docs[i] for i in I[0]]

def chat_with_knowledge(query, chat_history=None):
    relevant_chunks = retrieve_relevant_chunks(query)
    context = "\n".join(doc.page_content for doc in relevant_chunks)
    # Join relevant_chunks as strings; if they're Documents, extract page_content first.

    prompt = f"Use the following information to answer:\n{context}\n\nQuestion: {query}"

    message, new_history = chat_with_llama(prompt, chat_history)
    return message, new_history

# ------------- FASTAPI ENDPOINTS -------------

@app.get("/")
def root():
    return {"message": "EduConnect LLM Middleware running!"}

@app.post("/chat", response_model=ChatResponse)
def chat_endpoint(request: ChatRequest):
    formatted_history = []

    for msg in request.history:
        # Map frontend roles to LLM-style roles
        if msg.get("senderRole") == "system":
            role = "system"
        elif msg.get("isAI") or msg.get("sender") == "AI Assistant":
            role = "assistant"
        else:
            role = "user"

        formatted_history.append({
            "role": role,
            "content": msg.get("message", "")
        })
    
    message, _ = chat_with_knowledge(request.query, formatted_history)
    return ChatResponse(reply=message)

def run_chat():
    chat_history = []
    print("Start chatting with the bot (type 'exit' or 'quit' to stop):")
    while True:
        user_input = input("You: ")
        if user_input.lower() in ["exit", "quit"]:
            print("Goodbye!")
            break
        try:
            # chat_with_llama for basic chatbot
            # chat_with_knowledge for RAG chatbot
            bot_reply, chat_history = chat_with_knowledge(user_input, chat_history)
            print("Bot:", bot_reply)
        except Exception as e:
            print("Error:", e)

if __name__ == "__main__":
    #run_chat()
    uvicorn.run(app, host="0.0.0.0", port=8000)

