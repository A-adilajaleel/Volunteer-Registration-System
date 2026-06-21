# Volunteer Registration System

A full-stack web application for NGO volunteer management built with React and Django REST Framework.

## Features

- Volunteer Registration with skill & availability selection
- JWT-based Authentication (Login/Logout)
- Role-based access (Volunteer vs Admin)
- Admin Dashboard to view, approve, or reject volunteers
- Reports page with volunteer statistics (by status, skill, availability)
- SQLite database integration

## Tech Stack

**Frontend:** React, React Router, Tailwind CSS, Axios  
**Backend:** Django, Django REST Framework, Simple JWT  
**Database:** SQLite

## Project Structure
Volunteer-Registration-System/

├── backend/          # Django REST API

│   ├── core/         # Project settings

│   └── volunteers/   # Main app (models, views, serializers)

└── frontend/         # React app

└── src/

├── Pages/

├── components/

├── context/

└── services/

## Setup Instructions

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install django djangorestframework django-cors-headers djangorestframework-simplejwt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/register/` | POST | Register new volunteer |
| `/api/login/` | POST | Login (returns JWT tokens) |
| `/api/me/` | GET | Get logged-in user's profile |
| `/api/admin/volunteers/` | GET | List all volunteers (admin only) |
| `/api/admin/volunteers/<id>/status/` | PATCH | Approve/Reject volunteer (admin only) |
| `/api/admin/reports/summary/` | GET | Volunteer statistics (admin only) |