# TMMBS Website - Backend Integration Contracts

## Overview
This document outlines the API contracts and integration plan for replacing frontend mock data with real backend implementation.

## Current Mock Implementation (mock.js)

### Functions to Replace:
1. **mockSubmitContactForm(formData)** - Stores contact form submissions in localStorage
2. **mockSubscribeNewsletter(email)** - Stores newsletter subscriptions in localStorage

### Mock Data Structure:
- Contact Form: `{ name, email, phone, company, message, id, submittedAt }`
- Newsletter: `{ email, id, subscribedAt }`

## Backend Implementation Plan

### 1. MongoDB Models

#### ContactForm Model
```python
{
    name: str (required)
    email: str (required, email format)
    phone: str (required)
    company: str (optional)
    message: str (required)
    submitted_at: datetime (auto-generated)
    status: str (default: "new", options: "new", "contacted", "closed")
}
```

#### NewsletterSubscription Model
```python
{
    email: str (required, unique, email format)
    subscribed_at: datetime (auto-generated)
    is_active: bool (default: True)
}
```

### 2. API Endpoints

#### POST /api/contact
- **Purpose**: Submit contact form
- **Request Body**:
  ```json
  {
    "name": "string",
    "email": "string",
    "phone": "string",
    "company": "string (optional)",
    "message": "string"
  }
  ```
- **Response**: 
  ```json
  {
    "success": true,
    "message": "Contact form submitted successfully",
    "data": { contact_form_object }
  }
  ```
- **Additional Logic**: Send email notification to TMMBS admin

#### POST /api/newsletter/subscribe
- **Purpose**: Subscribe to newsletter
- **Request Body**:
  ```json
  {
    "email": "string"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Successfully subscribed to newsletter"
  }
  ```
- **Additional Logic**: Check for duplicate emails, send confirmation email

#### GET /api/contact/all (Admin endpoint)
- **Purpose**: Retrieve all contact form submissions
- **Response**:
  ```json
  {
    "success": true,
    "data": [ array_of_contacts ]
  }
  ```

#### GET /api/newsletter/all (Admin endpoint)
- **Purpose**: Retrieve all newsletter subscriptions
- **Response**:
  ```json
  {
    "success": true,
    "data": [ array_of_subscribers ]
  }
  ```

### 3. Email Notification Setup

#### Contact Form Email
- **To**: info@tmmbs.co.za (or configured admin email)
- **Subject**: "New Contact Form Submission - TMMBS Website"
- **Content**: Include name, email, phone, company, message

#### Newsletter Confirmation Email (Optional for MVP)
- **To**: subscriber email
- **Subject**: "Welcome to TMMBS Newsletter"
- **Content**: Confirmation message

### 4. Frontend Integration Changes

#### Replace in Contact.jsx:
- Import: `import { mockSubmitContactForm, mockSubscribeNewsletter } from '../mock'`
- With: `import axios from 'axios'`
- Replace `mockSubmitContactForm(formData)` with API call to `/api/contact`
- Replace `mockSubscribeNewsletter(email)` with API call to `/api/newsletter/subscribe`

#### API Base URL:
- Use `REACT_APP_BACKEND_URL` environment variable
- All endpoints prefixed with `/api`

### 5. Error Handling
- Validate email formats on backend
- Handle duplicate newsletter subscriptions gracefully
- Return appropriate error messages for validation failures
- Handle email sending failures without blocking form submission

### 6. Environment Variables Needed
- SMTP configuration for email sending (or use a mock email service for MVP)
- Admin email address for receiving contact form notifications

## Implementation Steps
1. Create MongoDB models
2. Implement API endpoints in server.py
3. Add email notification functionality
4. Update frontend to use real APIs instead of mock.js
5. Test contact form submission
6. Test newsletter subscription
7. Verify email notifications

## Notes
- Mock.js will remain in the codebase but won't be used after integration
- localStorage data will not be migrated to database (fresh start)
- Email functionality can be mocked initially if SMTP not configured
