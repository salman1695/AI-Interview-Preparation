from fastapi import FastAPI, File, UploadFile, Form
from pypdf import PdfReader
import io
import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from pydantic import BaseModel
import json
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings
from fastapi.middleware.cors import CORSMiddleware

# 1. `.env` file se API keys ko memory mein load karna
load_dotenv()

app = FastAPI(title="AI Interview Platform API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Abhi ke liye sab origins allow hain, taake frontend asani se connect ho sake
    allow_credentials=True,
    allow_methods=["*"],  # Saare methods (GET, POST, etc.) allowed hain
    allow_headers=["*"],  # Saare headers allowed hain
)

# 2. Gemini LLM ko initialize karna (Yeh bilkul sahi chal raha tha)
llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash",
    google_api_key=os.getenv("gemini_key")
)


@app.get("/")
def read_root():
    return {"message": "Welcome to AI Interview Backend! System is ready."}


@app.post("/generate-questions/")
async def generate_questions(
    job_description: str = Form(...),
    resume: UploadFile = File(...)
):
    if not resume.filename.endswith(".pdf"):
        return {"error": "Please upload a valid PDF resume."}
        
    try:
        file_content = await resume.read()
        pdf_reader = PdfReader(io.BytesIO(file_content))
        resume_text = ""
        for page in pdf_reader.pages:
            resume_text += page.extract_text() + "\n"
    except Exception as e:
        return {"error": f"Resume read error: {str(e)}"}

    prompt = f"""
    Using the Job Description and the Candidate's Resume provided below, generate exactly 5 technical interview questions.
    These questions should test the gap between the candidate's current skills and the job requirements. The questions first one is easy , second one is medium, third one is hard, fourth one is very hard and fifth one is expert level.

    Job Description:
    {job_description}

    Candidate Resume:
    {resume_text}

    CRITICAL: You must return the response ONLY as a valid JSON object. Do not include any markdown formatting (like ```json), no backticks, and no extra text outside the JSON.
    
    The JSON structure must be exactly like this:
    {{
        "questions": [
            {{"id": 1, "question": "First question here"}},
             {{"id": 2, "question": "Second question here"}}
        ]
    }}
    """

    try:
        ai_response = llm.invoke(
            prompt, 
            config={"response_mime_type": "application/json"}
        )
        json_data = json.loads(ai_response.content)
        
        return {
            "status": "Success",
            "data": json_data
        }
    except Exception as e:
        return {"error": f"AI Questions generate nahi kar saka: {str(e)}"}


class AnswerRequest(BaseModel):
    question: str
    user_answer: str


@app.post("/evaluate-answer/")
async def evaluate_answer(req: AnswerRequest):
    prompt = f"""
    You are an expert technical interviewer. Evaluate the candidate's answer for the given question.
    Provide a constructive feedback, a score out of 10, and an ideal model answer.

    Question:
    {req.question}

    Candidate's Answer:
    {req.user_answer}

    CRITICAL: You must return the response ONLY as a valid JSON object. Do not include markdown formatting (like ```json), no backticks, and no extra text.
    
    The JSON structure must be exactly like this:
    {{
        "score": 8,
        "strengths": "What the candidate did well...",
        "weaknesses": "What was missing or incorrect...",
        "improvement_tips": "How to make this answer better...",
        "model_answer": "The ideal professional answer for this question..."
    }}
    """

    try:
        ai_response = llm.invoke(
            prompt,
            config={"response_mime_type": "application/json"}
        )
        evaluation_data = json.loads(ai_response.content)
        
        return {
            "status": "Success",
            "evaluation": evaluation_data
        }
    except Exception as e:
        return {"error": f"Answer evaluate karne mein masla hua: {str(e)}"}
    

# 🔥 3. Hugging Face Local Embedding Model Setup (No API Key Required!)
# Pehli dafa run hone par ye thoda sa time lega model download karne mein, uske baad instant chalega.
embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")


def create_vector_db_from_resume(resume_text: str):
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=100)
    chunks = text_splitter.split_text(resume_text)
    
    # Hugging face embeddings ke zariye FAISS database banana
    vector_db = FAISS.from_texts(chunks, embeddings)
    return vector_db


@app.post("/analyze-skill-gap/")
async def analyze_skill_gap(
    job_description: UploadFile = File(...), # Yahan 'str' ki jagah 'UploadFile' karein
    resume: UploadFile = File(...)
):
    # Resume read karein
    resume_content = await resume.read()
    resume_text = PdfReader(io.BytesIO(resume_content)).pages[0].extract_text() # Simplified for example
    
    # JD read karein
    jd_content = await job_description.read()
    jd_text = jd_content.decode('utf-8') # JD ko text mein convert karein
    
    # Ab prompt mein 'jd_text' aur 'resume_text' use karein
    prompt = f"""
    Analyze the skill gap. Return EXACTLY this JSON structure...
    Job Description: {jd_text}
    Resume: {resume_text}
    """

    ai_response = llm.invoke(prompt)
    
    # JSON string ko dict mein convert karo
    import json
    try:
        analysis_json = json.loads(ai_response.content.replace("```json", "").replace("```", ""))
        return {
        "status": "Success",
        "analysis": {
            "matchPercentage": 75,
            "missingSkills": [{"skill": "AWS", "proficiencyLevel": "Beginner", "importance": "Critical"}],
            "actionableAdvice": [{"title": "Learn AWS", "description": "Study EC2"}]
        }
    }
    except:
        return {"error": "AI response was not valid JSON"}