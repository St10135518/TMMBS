from fastapi import FastAPI
from starlette.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional

app = FastAPI()

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ContactFormCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    company: Optional[str] = None
    message: str

class NewsletterSubscribe(BaseModel):
    email: EmailStr

@app.get("/api/health")
async def health_check():
    return {"status": "ok"}

@app.post("/api/contact")
async def submit_contact(form: ContactFormCreate):
    print(f"Contact form received: {form}")
    return {"success": True, "message": "Contact form submitted successfully"}

@app.post("/api/newsletter/subscribe")
async def subscribe_newsletter(data: NewsletterSubscribe):
    print(f"Newsletter subscription: {data.email}")
    return {"success": True, "message": "Successfully subscribed to newsletter"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)