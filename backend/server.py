from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Contact Form Models
class ContactFormCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    company: Optional[str] = None
    message: str

class ContactForm(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    company: Optional[str] = None
    message: str
    submitted_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "new"

# Newsletter Models
class NewsletterSubscriptionCreate(BaseModel):
    email: EmailStr

class NewsletterSubscription(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    subscribed_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    is_active: bool = True

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Contact Form Endpoints
@api_router.post("/contact")
async def submit_contact_form(form_data: ContactFormCreate):
    try:
        contact = ContactForm(**form_data.model_dump())
        contact_dict = contact.model_dump()
        
        # Convert datetime to ISO string for MongoDB
        contact_dict['submitted_at'] = contact_dict['submitted_at'].isoformat()
        
        # Insert into database
        await db.contact_forms.insert_one(contact_dict)
        
        # Send email notification (mock for now)
        await send_contact_form_email(contact_dict)
        
        logger.info(f"Contact form submitted: {contact.email}")
        
        return {
            "success": True,
            "message": "Contact form submitted successfully",
            "data": contact_dict
        }
    except Exception as e:
        logger.error(f"Error submitting contact form: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to submit contact form")

@api_router.get("/contact/all")
async def get_all_contacts():
    try:
        contacts = await db.contact_forms.find({}, {"_id": 0}).sort("submitted_at", -1).to_list(1000)
        
        # Convert ISO string timestamps back to datetime objects
        for contact in contacts:
            if isinstance(contact['submitted_at'], str):
                contact['submitted_at'] = datetime.fromisoformat(contact['submitted_at'])
        
        return {
            "success": True,
            "data": contacts
        }
    except Exception as e:
        logger.error(f"Error retrieving contacts: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to retrieve contacts")

# Newsletter Endpoints
@api_router.post("/newsletter/subscribe")
async def subscribe_newsletter(subscription: NewsletterSubscriptionCreate):
    try:
        # Check if email already exists
        existing = await db.newsletter_subscriptions.find_one({"email": subscription.email})
        
        if existing:
            return {
                "success": True,
                "message": "Email already subscribed to newsletter"
            }
        
        newsletter_sub = NewsletterSubscription(**subscription.model_dump())
        sub_dict = newsletter_sub.model_dump()
        
        # Convert datetime to ISO string for MongoDB
        sub_dict['subscribed_at'] = sub_dict['subscribed_at'].isoformat()
        
        # Insert into database
        await db.newsletter_subscriptions.insert_one(sub_dict)
        
        # Send confirmation email (mock for now)
        await send_newsletter_confirmation_email(subscription.email)
        
        logger.info(f"Newsletter subscription: {subscription.email}")
        
        return {
            "success": True,
            "message": "Successfully subscribed to newsletter"
        }
    except Exception as e:
        logger.error(f"Error subscribing to newsletter: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to subscribe to newsletter")

@api_router.get("/newsletter/all")
async def get_all_newsletter_subscribers():
    try:
        subscribers = await db.newsletter_subscriptions.find({}, {"_id": 0}).sort("subscribed_at", -1).to_list(1000)
        
        # Convert ISO string timestamps back to datetime objects
        for subscriber in subscribers:
            if isinstance(subscriber['subscribed_at'], str):
                subscriber['subscribed_at'] = datetime.fromisoformat(subscriber['subscribed_at'])
        
        return {
            "success": True,
            "data": subscribers
        }
    except Exception as e:
        logger.error(f"Error retrieving newsletter subscribers: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to retrieve subscribers")

# Email Functions (Mock for MVP)
async def send_contact_form_email(contact_data: dict):
    """
    Mock email sending function for contact form notifications.
    In production, integrate with SMTP or email service like SendGrid.
    """
    admin_email = "info@tmmbs.co.za"
    subject = "New Contact Form Submission - TMMBS Website"
    
    email_body = f"""
    New contact form submission received:
    
    Name: {contact_data['name']}
    Email: {contact_data['email']}
    Phone: {contact_data['phone']}
    Company: {contact_data.get('company', 'N/A')}
    
    Message:
    {contact_data['message']}
    
    Submitted at: {contact_data['submitted_at']}
    """
    
    logger.info(f"Mock Email - To: {admin_email}, Subject: {subject}")
    logger.info(f"Email Body:\n{email_body}")
    
    # In production, send actual email here
    return True

async def send_newsletter_confirmation_email(email: str):
    """
    Mock email sending function for newsletter confirmation.
    In production, integrate with SMTP or email service.
    """
    subject = "Welcome to TMMBS Newsletter"
    
    email_body = f"""
    Thank you for subscribing to the TMMBS newsletter!
    
    You will receive business insights, industry trends, and consulting tips.
    
    Best regards,
    TMMBS Team
    """
    
    logger.info(f"Mock Email - To: {email}, Subject: {subject}")
    logger.info(f"Email Body:\n{email_body}")
    
    # In production, send actual email here
    return True

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()