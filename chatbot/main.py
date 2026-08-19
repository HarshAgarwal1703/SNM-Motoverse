from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from chatbot import get_response


# =========================================================
# CREATE API
# =========================================================

app = FastAPI(
    title="SNM Motoverse Chatbot",
    description="AI-powered shopping assistant for SNM Motoverse",
    version="1.0.0"
)


# =========================================================
# CORS
# =========================================================

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173",
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


# =========================================================
# REQUEST MODEL
# =========================================================

class ChatRequest(BaseModel):

    message: str


# =========================================================
# RESPONSE MODEL
# =========================================================

class ChatResponse(BaseModel):

    intent: str

    confidence: float

    message: str

    product: dict | None = None


# =========================================================
# CHAT ENDPOINT
# =========================================================

@app.post(
    "/chat",
    response_model=ChatResponse
)
def chat(request: ChatRequest):

    # -----------------------------------------------------
    # VALIDATE MESSAGE
    # -----------------------------------------------------

    message = request.message.strip()

    if not message:

        raise HTTPException(
            status_code=400,
            detail="Message cannot be empty."
        )


    # -----------------------------------------------------
    # GET CHATBOT RESPONSE
    # -----------------------------------------------------

    try:

        response = get_response(
            message
        )

        return response


    except Exception as error:

        print(
            "Chatbot error:",
            error
        )

        raise HTTPException(
            status_code=500,
            detail=(
                "Sorry, something went wrong "
                "while processing your message."
            )
        )


# =========================================================
# HEALTH CHECK
# =========================================================

@app.get("/")
def home():

    return {
        "status": "SNM Motoverse chatbot running"
    }


# =========================================================
# CHATBOT STATUS
# =========================================================

@app.get("/health")
def health():

    return {
        "status": "healthy",
        "service": "SNM Motoverse AI Chatbot"
    }