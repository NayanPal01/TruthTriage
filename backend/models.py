# backend/models.py

from pydantic import BaseModel
from typing import List, Dict, Optional

class ChatRequest(BaseModel):
    """Request model for chat endpoint"""
    query: str
    
    class Config:
        json_schema_extra = {
            "example": {
                "query": "What is paracetamol used for?"
            }
        }

class Source(BaseModel):
    """Source document information"""
    content: str
    metadata: Dict

class ChatResponse(BaseModel):
    """Response model for chat endpoint"""
    answer: str
    sources: List[Source]
    
    class Config:
        json_schema_extra = {
            "example": {
                "answer": "Paracetamol is used for...",
                "sources": [
                    {
                        "content": "Paracetamol is a commonly used medicine...",
                        "metadata": {"page": 1, "source": "researchpaper1.pdf"}
                    }
                ]
            }
        }

class HealthResponse(BaseModel):
    """Health check response"""
    status: str
    message: str