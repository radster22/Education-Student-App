# from langchain.embeddings import SentenceTransformerEmbeddings
# from langchain.vectorstores import FAISS
# from langchain.chains import VectorDBQA
# from langchain.prompts import PromptTemplate
# from langchain.agents import initialize_agent, Tool, AgentType
# from langchain.llms import OpenAI

import os
import pdfplumber
from langchain_text_splitters import RecursiveCharacterTextSplitter
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np

def load_file(file_path):
    ext = os.path.splitext(file_path)[-1].lower()
    
    if ext == ".txt":
        with open(file_path, "r", encoding="utf-8") as f:
            return f.read()
    
    elif ext == ".pdf":
        text = ""
        with pdfplumber.open(file_path) as pdf:
            for page in pdf.pages:
                text += page.extract_text() + "\n"
        return text
    
    else:
        raise ValueError("Unsupported file type. Use .txt or .pdf.")


file_path = "my_notes.txt"  # Change this to the file you want to process
raw_text = load_file(file_path)

# Load data
text_splitter = RecursiveCharacterTextSplitter(chunk_size=300, chunk_overlap=50)
docs = text_splitter.create_documents([raw_text])
doc_texts = [doc.page_content for doc in docs]
#  basic text spliting docs = f.read().split(".")  # basic chunking by sentence

# Embed chunks
# Load model for embeddings
embedder = SentenceTransformer("all-MiniLM-L6-v2")
embeddings = embedder.encode(doc_texts)

# Build FAISS index
index = faiss.IndexFlatL2(embeddings.shape[1])
index.add(np.array(embeddings))

#print(doc_texts[10])  # print first chunk to verify