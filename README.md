# AI Resume Builder

A modern React application for creating professional resumes with AI assistance.

## Features

- AI-powered resume generation using Google Gemini
- Multiple resume templates with customizable themes
- User authentication with Clerk
- Real-time preview of resume changes
- Export and share functionality
- Sections: Personal Details, Summary, Experience, Education, Projects, Skills, Achievements

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Clerk Authentication
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key_here

# Strapi Backend API
VITE_STRIPE_API_KEY=your_strapi_api_token_here

# Google Gemini AI API
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# Base URL for sharing resumes (optional - defaults to current domain)
# For production: VITE_BASE_URL=https://resumate.deydev.fun
# For development: VITE_BASE_URL=http://localhost:5173
VITE_BASE_URL=http://localhost:5173
```

## Setup Instructions

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables (see above)
4. Start development server: `npm run dev`
5. Build for production: `npm run build`

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- Clerk (Authentication)
- Google Gemini AI
- React Router
- Axios
- Radix UI Components
