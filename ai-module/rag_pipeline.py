import os
from langchain.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.embeddings.openai import OpenAIEmbeddings
from langchain.vectorstores import Pinecone
from langchain.llms import OpenAI
from langchain.chains.question_answering import load_qa_chain
import pinecone

# Initialize Pinecone
pinecone.init(
    api_key=os.environ.get("PINECONE_API_KEY"),
    environment=os.environ.get("PINECONE_ENV")
)

index_name = "neurolearn"

def process_and_upload_document(file_path):
    # 1. Load document
    loader = PyPDFLoader(file_path)
    data = loader.load()

    # 2. Split into chunks
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
    texts = text_splitter.split_documents(data)

    # 3. Create embeddings and store in Pinecone
    embeddings = OpenAIEmbeddings(openai_api_key=os.environ.get("OPENAI_API_KEY"))
    docsearch = Pinecone.from_texts([t.page_content for t in texts], embeddings, index_name=index_name)
    
    return docsearch

def ask_question(query):
    embeddings = OpenAIEmbeddings(openai_api_key=os.environ.get("OPENAI_API_KEY"))
    docsearch = Pinecone.from_existing_index(index_name=index_name, embedding=embeddings)
    
    docs = docsearch.similarity_search(query)
    
    llm = OpenAI(temperature=0, openai_api_key=os.environ.get("OPENAI_API_KEY"))
    chain = load_qa_chain(llm, chain_type="stuff")
    
    response = chain.run(input_documents=docs, question=query)
    return response

if __name__ == "__main__":
    # Example usage:
    # process_and_upload_document("path/to/lecture_notes.pdf")
    # print(ask_question("What is the main topic of the lecture?"))
    pass
