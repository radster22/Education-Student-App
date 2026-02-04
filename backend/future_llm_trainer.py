# llm_trainer.py
"""
LLM Trainer + Inference middleware scaffold for Student & Teacher roles.

How to use:
- Fill OPENAI_API_KEY with your key (TODO below)
- Start FastAPI with: uvicorn llm_trainer:app --reload --port 8000
- Call endpoints from TypeScript (examples provided at bottom of chat response)

TODOs:
- TODO: Create your LLM API key (preferred models: GPT family via OpenAI or HuggingFace models + adapters)
- TODO: Add persistent database (Postgres / MySQL) + Vector DB (e.g. Pinecone, Weaviate, FAISS) for retrieval
- TODO: Add authentication & authorization for teacher/student endpoints
"""

from typing import List, Optional, Dict, Any
from pydantic import BaseModel
import os
import logging

# FastAPI for the HTTP API (so TS can call it)
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

# Basic OpenAI client usage (you can replace with huggingface/transformers flows)
# NOTE: install openai: pip install openai
import openai

# ---------- CONFIG ----------
OPENAI_API_KEY = "enter your api key"   # TODO: Create your LLM API key and paste here (or use ENV var)
# TODO: Prefer environment variables in production:
if os.getenv("OPENAI_API_KEY"):
    OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
openai.api_key = OPENAI_API_KEY

DEFAULT_GPT_MODEL = "gpt-4o"  # replace as appropriate or make configurable
# ----------------------------

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# ---------------- Prompt Templates ----------------
# Role: Student - The LLM used to respond to students and rephrase/simplify
STUDENT_PROMPT_TEMPLATE = """
You are a friendly, patient, encouraging learning assistant for SUBJECT: {subject_name}.
The student message:
\"\"\"{student_message}\"\"\"

Context: {context_snippet}

Rules:
1. Provide a short, simple explanation in bullet points or 2–4 short paragraphs (use simple words).
2. If the student seems confused, ask 1-2 clarifying questions in a supportive tone.
3. Offer a small practice: either 1 quick multiple choice or 1 short written prompt (choose based on the content).
4. Cite exactly which teacher-provided material snippet you used in the answer (id or short excerpt).
5. Avoid giving away long solutions to graded assignments; prefer hints and steps.
6. If asked, rephrase the same content in an even simpler style or with an analogy.
7. Try to keep response under ~250 words unless the student explicitly asks for more detail.

Return output as JSON with keys:
- "answer": string (the explanation)
- "clarifying_questions": [str] (optional)
- "practice": { "type": "mcq" or "qa", "payload": {...} } (optional)
- "source_ref": string
"""

# Role: Teacher - The LLM to process messages for teachers
TEACHER_PROMPT_TEMPLATE = """
You are an assistant to the teacher for SUBJECT: {subject_name}.
You will be given:
- one or more student messages (list)
- recent engagement stats: {engagement_summary}
- top confusion signals: {confusion_signals}

Tasks:
1. For each student message produce: concise summary (1-2 sentences), suggested intervention (1 sentence), difficulty estimate (easy/medium/hard).
2. Produce a short class-level summary of top 3 misconceptions across students.
3. Generate 3 targeted MCQs (with 4 choices each and correct answer) addressing the most common misconception.
4. Suggest one personalized message the teacher can send to the most at-risk student.
Return as JSON with keys: "student_summaries", "class_misconceptions", "mcqs", "teacher_message"
"""

# ---------------- Data Models for FastAPI ----------------
class ChatRequest(BaseModel):
    role: str  # "student" or "teacher"
    course_id: str
    subject_name: Optional[str] = None
    user_id: Optional[str] = None
    message: Optional[str] = None
    student_messages: Optional[List[Dict[str, Any]]] = None  # for teacher role
    top_k_context: Optional[int] = 3

class TrainRequest(BaseModel):
    teacher_id: str
    course_id: str
    subject_name: str
    materials: List[Dict[str, str]]  # list of { "id": "slide_1", "text": "..." }

class PracticeRequest(BaseModel):
    course_id: str
    subject_name: str
    difficulty: Optional[str] = "medium"
    count: Optional[int] = 5

# ---------------- Simple in-memory store (replace with DB) ----------------
DATABASE = {
    "courses": {},  # course_id -> { subject_name, teacher_id, materials: [...] }
    "user_progress": {},  # user_id -> progress
    "engagement": {}  # course_id -> per-student engagement stats
}

# ---------------- Utility: naive retrieval (replace with vector DB) ----------------
def naive_retrieve(course_id: str, query: str, top_k: int = 3) -> List[Dict[str,str]]:
    """
    Naive retrieval: does a keyword search across teacher materials.
    Replace with vector search (FAISS / Pinecone) in production.
    """
    course = DATABASE["courses"].get(course_id, {})
    materials = course.get("materials", [])
    results = []
    q = query.lower()
    for m in materials:
        text = m.get("text", "").lower()
        score = text.count(q.split()[0]) if q.split() else 0
        if q in text or score > 0:
            results.append({"id": m.get("id"), "text": m.get("text")})
    return results[:top_k]

# ---------------- LLM Interaction wrappers ----------------
def openai_generate(prompt: str, model: str = DEFAULT_GPT_MODEL, max_tokens: int = 512) -> str:
    """
    Simple wrapper to call OpenAI completion API (chat completions).
    You can replace with any provider's API (HuggingFace inference endpoints).
    """
    try:
        # NOTE: adapt payload for the specific model API you use.
        resp = openai.ChatCompletion.create(
            model=model,
            messages=[{"role":"system", "content":"You are an educational assistant."},
                      {"role":"user", "content": prompt}],
            max_tokens=max_tokens,
            temperature=0.2
        )
        content = resp["choices"][0]["message"]["content"]
        return content
    except Exception as e:
        logger.exception("OpenAI API call failed")
        raise

# ---------------- Core logic ----------------
def handle_student_chat(course_id: str, subject_name: str, user_id: str, message: str, top_k_context: int = 3) -> Dict:
    # 1) retrieve teacher materials relevant to message
    context_snippets = naive_retrieve(course_id, message, top_k=top_k_context)
    context_text = "\n---\n".join([f"[{s['id']}] {s['text'][:400]}" for s in context_snippets]) or "No relevant materials found."

    prompt = STUDENT_PROMPT_TEMPLATE.format(
        subject_name=subject_name or "Unknown",
        student_message=message,
        context_snippet=context_text
    )

    logger.info("Student prompt length: %d", len(prompt))
    gen = openai_generate(prompt)

    # In production, parse JSON safely. Here we attempt simple parse (user can change).
    return {"raw": gen, "context_used": context_snippets}

def handle_teacher_request(course_id: str, subject_name: str, teacher_id: str, student_messages: List[Dict], engagement_summary: str = "", confusion_signals: str = "") -> Dict:
    # prepare prompt
    prompt = TEACHER_PROMPT_TEMPLATE.format(
        subject_name=subject_name,
        engagement_summary=engagement_summary,
        confusion_signals=confusion_signals
    )
    # embed student messages into prompt
    prompt += "\n\nStudent messages:\n"
    for sm in student_messages:
        prompt += f"- [{sm.get('user_id')}] {sm.get('message')}\n"

    gen = openai_generate(prompt)
    return {"raw": gen}

# ---------------- Training scaffold (HuggingFace/LoRA example) ----------------
def create_instruction_pairs_from_materials(materials: List[Dict[str,str]]) -> List[Dict[str,str]]:
    """
    Convert raw teacher materials to a list of instruction-response examples.
    Very naive: chunk text and create "Explain this in simple terms" pairs.
    In production, add more sophisticated labeling/paraphrasing and human review.
    """
    examples = []
    for m in materials:
        text = m.get("text","").strip()
        if not text:
            continue
        # split into paragraphs and make small chunks
        chunks = text.split("\n\n")
        for i, chunk in enumerate(chunks):
            if len(chunk.strip()) < 30:
                continue
            # instruct
            instruction = f"Explain this content in simple terms and provide a 1-question practice item: {chunk[:500]}"
            output = f"Explanation: (human) {chunk[:500]}"  # TODO: you might want to generate this using general model for pseudo-labels
            examples.append({"instruction": instruction, "output": output})
    return examples

# Example function showing how you might fine-tune using HuggingFace Trainer (scaffold only)
def hf_finetune_scaffold(local_dataset: List[Dict[str,str]], model_name: str = "tiiuae/falcon-7b", output_dir: str = "./fine_tuned_model"):
    """
    WARNING: This is scaffold pseudocode. Full fine-tuning requires heavy infra, GPUs and many considerations.
    Consider LoRA / PEFT adapters rather than full fine-tune for per-teacher models.
    """
    # TODO: implement real HF trainer code, use datasets, tokenizers etc.
    raise NotImplementedError("HuggingFace fine-tune scaffold - implement in your infra using PEFT/LoRA for adapters.")

# ---------------- FastAPI app ----------------
app = FastAPI(title="LLM Trainer Middleware (Student/Teacher)")

# Allow CORS for local dev (update origins in prod)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # TODO: lock this down
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/register_course")
def register_course(course_id: str, subject_name: str, teacher_id: str):
    if course_id in DATABASE["courses"]:
        raise HTTPException(status_code=400, detail="Course already exists")
    DATABASE["courses"][course_id] = {"subject_name": subject_name, "teacher_id": teacher_id, "materials": []}
    return {"ok": True, "course_id": course_id}

@app.post("/upload_materials")
def upload_materials(req: TrainRequest):
    # Only teacher endpoint uploads material
    c = DATABASE["courses"].get(req.course_id)
    if not c:
        raise HTTPException(status_code=404, detail="Course not found")
    # store materials in-memory for now
    c["materials"].extend(req.materials)
    return {"ok": True, "num_materials": len(c["materials"])}

@app.post("/train")
def train_endpoint(req: TrainRequest):
    """
    Endpoint to create training pairs and either:
    - Kick off a fine-tune job (OpenAI or HF)
    - Or create teacher-specific indexes for RAG
    """
    # 1. persist materials
    c = DATABASE["courses"].get(req.course_id)
    if not c:
        DATABASE["courses"][req.course_id] = {"subject_name": req.subject_name, "teacher_id": req.teacher_id, "materials": req.materials}
    else:
        c["materials"].extend(req.materials)
    # 2. create instruction pairs
    pairs = create_instruction_pairs_from_materials(req.materials)
    # 3. TODO: Kick off adapter fine-tune or create vector index
    # For now, we return the created examples
    return {"ok": True, "pairs_created": len(pairs), "pairs_sample": pairs[:2]}

@app.post("/chat")
def chat_endpoint(req: ChatRequest):
    if req.role not in ("student", "teacher"):
        raise HTTPException(status_code=400, detail="role must be 'student' or 'teacher'")

    if req.role == "student":
        if not req.message or not req.user_id or not req.course_id:
            raise HTTPException(status_code=400, detail="student role requires message, user_id and course_id")
        subject = req.subject_name or DATABASE["courses"].get(req.course_id, {}).get("subject_name", "Unknown")
        resp = handle_student_chat(req.course_id, subject, req.user_id, req.message, req.top_k_context)
        return resp
    else:
        # teacher role
        if not req.student_messages or not req.course_id:
            raise HTTPException(status_code=400, detail="teacher role requires student_messages list and course_id")
        subject = req.subject_name or DATABASE["courses"].get(req.course_id, {}).get("subject_name", "Unknown")
        # crude engagement/confusion signals (in production compute real stats)
        engagement_summary = DATABASE["engagement"].get(req.course_id, "no engagement data")
        confusion_signals = "auto-detected confusion signals"
        resp = handle_teacher_request(req.course_id, subject, "teacher", req.student_messages, engagement_summary, confusion_signals)
        return resp

@app.post("/practice")
def practice_endpoint(req: PracticeRequest):
    # Generate practice items using teacher's materials
    course = DATABASE["courses"].get(req.course_id)
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    # Use a simple prompt to ask LLM to create practice
    prompt = f"Create {req.count} practice items for subject {req.subject_name} at difficulty {req.difficulty}. Use teacher materials: "
    for m in course.get("materials", [])[:5]:
        prompt += f"\n- [{m['id']}] {m['text'][:200]}"
    gen = openai_generate(prompt)
    return {"raw": gen}

# Run as `uvicorn llm_trainer:app --reload --port 8000` in your terminal.

# ---------------- If run as script (quick demo) ----------------
if __name__ == "__main__":
    # Quick demo of how to call functions locally
    # TODO: remove or adapt
    demo_course = "demo_course_1"
    DATABASE["courses"][demo_course] = {"subject_name": "Algebra 1", "teacher_id": "t1", "materials": [
        {"id": "slide_1", "text": "Quadratic equations: ax^2 + bx + c = 0. Use discriminant b^2 - 4ac to check roots."},
        {"id": "slide_2", "text": "Factorization methods: grouping, formula"}
    ]}
    # Example student chat
    try:
        out = handle_student_chat(demo_course, "Algebra 1", user_id="s1", message="I don't understand discriminant, how to know roots?", top_k_context=2)
        print("DEMO OUTPUT:", out["raw"])
    except Exception as e:
        print("Demo failed:", e)
