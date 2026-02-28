# backend/rag_service.py

from langchain_community.document_loaders import PyPDFLoader
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain.chains import RetrievalQA
from langchain_groq import ChatGroq
import os
from dotenv import load_dotenv

load_dotenv()

class RAGService:
    def __init__(self):
        self.vectorstore = None
        self.qa_chain = None
        self.initialize_vectorstore()
    
    def initialize_vectorstore(self):
        """Load PDF and create vectorstore (runs once when server starts)"""
        
        pdf_path = "../data/WHO.pdf"
        
        # Load PDF
        loader = PyPDFLoader(pdf_path)
        documents = loader.load()
        
        # Split into chunks
        text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=100
        )
        docs = text_splitter.split_documents(documents)
        
        # Create embeddings
        embeddings = HuggingFaceEmbeddings(
            model_name="all-MiniLM-L6-v2"
        )
        
        # Create vectorstore
        self.vectorstore = FAISS.from_documents(docs, embeddings)
        
        # Initialize LLM
        groq_chat = ChatGroq(
            groq_api_key=os.environ.get("GROQ_API_KEY"),
            model_name="llama-3.1-8b-instant"
        )
        
        # Create QA chain
        self.qa_chain = RetrievalQA.from_chain_type(
            llm=groq_chat,
            chain_type='stuff',
            retriever=self.vectorstore.as_retriever(search_kwargs={"k": 3}),
            return_source_documents=True
        )
    
    def get_answer(self, query: str):
        """Get answer for a query"""
        
        if self.qa_chain is None:
            raise Exception("RAG system not initialized")
        
        # Run the query
        result = self.qa_chain.invoke({"query": query})
        
        # Extract answer and sources
        answer = result["result"]
        source_documents = result.get("source_documents", [])
        
        # Format sources
        sources = []
        for doc in source_documents:
            sources.append({
                "content": doc.page_content[:200],  # First 200 chars
                "metadata": doc.metadata
            })
        
        return {
            "answer": answer,
            "sources": sources
        }

# Create a single instance (singleton pattern)
rag_service = RAGService()