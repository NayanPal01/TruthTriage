from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import ChatRequest, ChatResponse, HealthResponse
from rag_service import rag_service
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="TruthTriage API",
    description="Medical AI Assistant Backend",
    version="1.0.0"
)

# CORS - Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Check if API is running"""
    return {
        "status": "healthy",
        "message": "TruthTriage API is running"
    }

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """Send medical query and get answer with sources"""
    try:
        logger.info(f"Received query: {request.query}")
        result = rag_service.get_answer(request.query)
        logger.info(f"Generated answer successfully")
        return result
    except Exception as e:
        logger.error(f"Error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/documents")
async def get_documents():
    """Get loaded documents"""
    return {
        "documents": [
            {"name": "researchpaper1.pdf", "status": "loaded"}
        ]
    }

@app.get("/")
async def root():
    """Welcome message"""
    return {
        "message": "Welcome to TruthTriage API",
        "docs": "/docs",
        "health": "/health"
    }