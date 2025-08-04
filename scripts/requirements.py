"""
Requirements and Dependencies for LLM Document Processing System
This script lists all the Python packages needed for the backend implementation.
"""

# Core requirements for the LLM Document Processing System
requirements = {
    "web_framework": [
        "flask==2.3.3",
        "flask-cors==4.0.0",
        "flask-login==0.6.3",
        "flask-jwt-extended==4.5.3"
    ],
    
    "llm_and_nlp": [
        "langchain==0.0.350",
        "langchain-community==0.0.38",
        "transformers==4.36.0",
        "sentence-transformers==2.2.2",
        "torch==2.1.0",
        "tokenizers==0.15.0"
    ],
    
    "document_processing": [
        "PyMuPDF==1.23.8",  # PDF processing
        "python-docx==1.1.0",  # DOCX processing
        "email-parser==0.1.0",  # Email parsing
        "python-magic==0.4.27",  # File type detection
        "pypdf==3.0.0"  # Alternative PDF processing
    ],
    
    "vector_database": [
        "pinecone-client==2.2.4",
        "chromadb==0.4.18",  # Alternative vector DB
        "faiss-cpu==1.7.4"  # Alternative vector search
    ],
    
    "audio_processing": [
        "whisper-ai==20231117",
        "librosa==0.10.1",
        "soundfile==0.12.1"
    ],
    
    "utilities": [
        "python-dotenv==1.0.0",
        "requests==2.31.0",
        "numpy==1.24.3",
        "pandas==2.1.4",
        "scikit-learn==1.3.2"
    ],
    
    "development": [
        "pytest==7.4.3",
        "black==23.11.0",
        "flake8==6.1.0",
        "jupyter==1.0.0"
    ],
    
    "openai": [
        "openai==0.27.8"
    ],
    
    "validation": [
        "zod==3.19.1"
    ]
}

def generate_requirements_txt():
    """Generate requirements.txt file"""
    all_requirements = []
    
    for category, packages in requirements.items():
        all_requirements.extend(packages)
    
    requirements_content = "\n".join(all_requirements)
    
    print("# LLM Document Processing System - Requirements")
    print("# Generated automatically")
    print()
    
    for category, packages in requirements.items():
        print(f"# {category.replace('_', ' ').title()}")
        for package in packages:
            print(package)
        print()

def print_installation_commands():
    """Print installation commands for different environments"""
    
    print("Installation Commands:")
    print("=" * 50)
    
    print("\n1. Create Virtual Environment:")
    print("python -m venv llm-doc-processor")
    print("source llm-doc-processor/bin/activate  # Linux/Mac")
    print("llm-doc-processor\\Scripts\\activate     # Windows")
    
    print("\n2. Install Core Dependencies:")
    print("pip install flask flask-cors flask-login flask-jwt-extended")
    print("pip install langchain transformers sentence-transformers torch")
    print("pip install PyMuPDF python-docx pinecone-client")
    print("pip install python-dotenv requests numpy pandas")
    
    print("\n3. Install Optional Dependencies:")
    print("pip install openai-whisper librosa  # For audio processing")
    print("pip install chromadb faiss-cpu      # Alternative vector stores")
    print("pip install pytest black flake8     # Development tools")
    print("pip install openai zod             # Additional utilities")
    
    print("\n4. Environment Variables (.env file):")
    env_vars = """
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_ENVIRONMENT=your_pinecone_environment
OPENAI_API_KEY=your_openai_api_key
HUGGINGFACE_API_KEY=your_huggingface_api_key
FLASK_SECRET_KEY=your_secret_key
DATABASE_URL=sqlite:///app.db
"""
    print(env_vars)

def generate_requirements():
    """
    Generates a requirements.txt file with the necessary dependencies for the LLM Document Processing System.
    """
    packages = [
        "flask",
        "langchain",
        "transformers",
        "sentence-transformers",
        "pinecone-client",
        "pypdf",
        "python-docx",
        "email-parser",
        "whisper-ai",
        "flask-login",
        "PyMuPDF",
        "python-dotenv",
        "openai",
        "zod"
    ]

    with open("requirements.txt", "w") as f:
        for package in packages:
            f.write(f"{package}\n")

if __name__ == "__main__":
    generate_requirements_txt()
    print_installation_commands()
    generate_requirements()
    print("requirements.txt file generated successfully.")
