"""
Content loading utilities for PDF and text files
"""
from pypdf import PdfReader
import PyPDF2


def load_content(file_path):
    """
    Load content from PDF or text file
    
    Args:
        file_path: Path to the file
        
    Returns:
        str: Extracted text content
    """
    if file_path.endswith(".pdf"):
        pdf = PdfReader(file_path)
        text = ""
        for page in pdf.pages:
            text += page.extract_text()
        return text
    elif file_path.endswith(".txt"):
        with open(file_path, "r", encoding="utf-8") as file:
            return file.read()
    else:
        print("Unsupported file format")
        return ""


def load_content_streamlit(upload_file):
    """
    Load content from Streamlit uploaded file
    
    Args:
        upload_file: Streamlit UploadedFile object
        
    Returns:
        str: Extracted text content
    """
    if upload_file is not None:
        # Read the PDF file
        pdf_reader = PyPDF2.PdfReader(upload_file)
        # Extract the content
        content = ""
        for page in pdf_reader.pages:
            content += page.extract_text()
        return content
    return ""
