# 🎓 LearnAI - AI-Powered Online Learning Platform

[![Next.js](https://img.shields.io/badge/Next.js-15.0-black?style=flat&logo=next.js)](https://nextjs.org/)

> **Democratizing Education Through AI** - Create comprehensive courses in minutes, not weeks.

LearnAI is an innovative e-learning platform that leverages Google's Gemini 2.0 Flash AI to automate course creation, content generation, and resource curation. Built as a final year project (7th & 8th Semester) for the Department of Computer Science and Engineering.

**🌐 Live Demo:** [https://online-learning-platform-snowy.vercel.app](https://online-learning-platform-snowy.vercel.app)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Project Structure](#-project-structure)
- [Usage Guide](#-usage-guide)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)

---

## ✨ Features

### 🎯 For Course Creators

- **AI-Powered Course Generation**: Generate complete course structures with chapters, topics, and durations in seconds
- **Automated Content Creation**: AI generates detailed, HTML-formatted content for each chapter
- **Intelligent Video Integration**: Automatically discovers and embeds relevant YouTube videos
- **Custom Banner Generation**: AI-generated course banner images
- **Course Management**: Edit, publish, and manage multiple courses from a unified dashboard

### 📚 For Learners

- **Course Discovery**: Browse and search through available courses by category and difficulty level
- **One-Click Enrollment**: Instant enrollment without payment barriers
- **Progress Tracking**: Real-time progress calculation with visual indicators
- **Chapter Completion**: Mark chapters as complete and track learning journey
- **Integrated Video Learning**: Watch curated YouTube videos within the platform
- **Responsive Design**: Seamless experience across desktop, tablet, and mobile devices

### 🔐 Platform Features

- **Secure Authentication**: Email/password and OAuth (Google, GitHub) via Clerk
- **User Profiles**: Personalized dashboards with enrolled courses
- **Search & Filter**: Find courses by name, category, or difficulty level
- **Dark Theme UI**: Modern, accessible interface built with Shadcn/ui
- **Serverless Architecture**: Auto-scaling, cost-effective deployment

---

## 🛠 Tech Stack

### Frontend

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 18
- **Styling**: Tailwind CSS 3.4
- **Component Library**: Shadcn/ui
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Video Player**: React YouTube

### Backend

- **Runtime**: Node.js (Next.js API Routes)
- **Database**: Neon PostgreSQL (Serverless)
- **ORM**: Drizzle ORM
- **Authentication**: Clerk

### AI & Integrations

- **AI Model**: Google Gemini 2.0 Flash
- **Video API**: YouTube Data API v3
- **Image Generation**: AI Guru Lab API key
- **HTTP Client**: Axios

### DevOps

- **Deployment**: Vercel
- **Version Control**: Git & GitHub
- **Package Manager**: npm
- **Language**: TypeScript

---

## 🏗 System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend Layer                        │
│       Next.js 15 + React 18 + Tailwind CSS              │
│              Clerk Authentication                        │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                   API Layer                              │
│         Next.js API Routes (Serverless)                 │
│           Server Actions & Components                    │
└────────────────────┬────────────────────────────────────┘
                     │
        ┌────────────┼────────────┬────────────┐
        │            │            │            │
┌───────▼──────┐ ┌──▼──────┐ ┌──▼──────┐ ┌──▼────────┐
│   AI Layer   │ │Database │ │YouTube  │ │   Image   │
│  Gemini 2.0  │ │Neon DB  │ │API v3   │ │    Gen    │
│    Flash     │ │Drizzle  │ │         │ │           │
└──────────────┘ └─────────┘ └─────────┘ └───────────┘
```

### Data Flow

**Course Creation Flow:**

```
User Input → AI Prompt → Gemini API → Parse JSON →
Generate Banner → Store in DB → Display Preview →
Generate Content → Fetch Videos → Publish Course
```

**Learning Flow:**

```
Browse Courses → View Details → Enroll → Access Content →
Watch Videos → Complete Chapters → Track Progress → Course Completion
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn
- PostgreSQL database (or Neon account)
- API Keys for:
  - Google Gemini AI
  - YouTube Data API v3
  - Clerk Authentication
  - AI Guru Lab API key (for image generation)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/adarsh-jha-dev/online-learning-platform.git
cd online-learning-platform
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Set up environment variables**

```bash
cp .env.example .env
```

Edit `.env` with your API keys (see [Environment Variables](#-environment-variables))

4. **Set up the database**

```bash
# Generate database schema
npm run db:generate

# Push schema to database
npm run db:push
```

5. **Run the development server**

```bash
npm run dev
```

6. **Open your browser**

```
Navigate to http://localhost:3000
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@host/database?sslmode=require"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"

# Google Gemini AI
NEXT_PUBLIC_GEMINI_API_KEY="AIza..."

# YouTube Data API
NEXT_PUBLIC_YOUTUBE_API_KEY="AIza..."

# Image Generation API Key
AI_GURU_LAB_API="ask..."

# App URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Getting API Keys

1. **Neon Database**

   - Sign up at [neon.tech](https://neon.tech)
   - Create a new project
   - Copy the connection string

2. **Clerk Authentication**

   - Sign up at [clerk.com](https://clerk.com)
   - Create a new application
   - Copy publishable and secret keys

3. **Google Gemini AI**

   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Enable Gemini API

4. **YouTube Data API**

   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project
   - Enable YouTube Data API v3
   - Create credentials (API Key)

5. **AI Guru Lab API**

   - Go to [AI Guru Lab Dashboard](https://www.aigurulab.tech/dashboard)
   - Create an account if you don't have one
   - Copy the API key from sidebar
   - You'll get free 20 credits (1 Credit = 1 Image)

---

## 📁 Project Structure

```
online-learning-platform/
├── app/
│   ├── (auth)/
│   │   ├── sign-in/[[...sign-in]]/page.jsx
│   │   └── sign-up/[[...sign-up]]/page.jsx
│   ├── (routes)/
│   │   ├── dashboard/
│   │   │   ├── _components/
│   │   │   │   ├── CourseCard.jsx
│   │   │   │   ├── SideNav.jsx
│   │   │   │   └── WelcomeBanner.jsx
│   │   │   └── page.jsx
│   │   ├── create-course/
│   │   │   ├── [courseId]/
│   │   │   │   └── page.jsx
│   │   │   └── page.jsx
│   │   ├── course/
│   │   │   └── [courseId]/
│   │   │       ├── [chapterId]/
│   │   │       │   └── page.jsx
│   │   │       └── page.jsx
│   │   └── explore/
│   │       └── page.jsx
│   ├── api/
│   │   └── generate-course/
│   │       └── route.js
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
├── components/
│   ├── ui/
│   │   ├── button.jsx
│   │   ├── card.jsx
│   │   ├── input.jsx
│   │   ├── progress.jsx
│   │   └── ...
│   └── custom/
│       ├── Header.jsx
│       └── LoadingSpinner.jsx
├── configs/
│   ├── AiModel.jsx          # Gemini AI configuration
│   ├── db.jsx                # Database connection
│   ├── schema.jsx            # Database schema
│   └── service.jsx           # External API services
├── lib/
│   └── utils.js              # Utility functions
├── public/
│   ├── logo.svg
│   └── ...
├── drizzle/
│   └── migrations/           # Database migrations
├── .env.local                # Environment variables (not in repo)
├── .gitignore
├── next.config.js
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

---

## 📖 Usage Guide

### Creating Your First Course

1. **Sign Up/Login**

   - Click "Get Started" on the homepage
   - Sign up with email or OAuth (Google/GitHub)

2. **Navigate to Dashboard**

   - Click "Create New Course" button

3. **Fill Course Details**

   ```
   - Course Topic: e.g., "Introduction to Machine Learning"
   - Description: Brief overview of the course
   - Category: Select from dropdown (Programming, Data Science, etc.)
   - Difficulty Level: Beginner / Intermediate / Advanced
   - Number of Chapters: 5-15 recommended
   - Include Videos: Yes/No
   ```

4. **Generate Course Layout**

   - Click "Generate" button
   - AI will create chapter structure in ~5 seconds
   - Review the generated chapters and topics

5. **Generate Content**

   - Click "Generate Content" for each chapter
   - AI creates detailed content with examples
   - YouTube videos are automatically fetched
   - Takes ~3-5 seconds per chapter

6. **Publish Course**
   - Review all content
   - Click "Publish Course"
   - Course is now available for enrollment

### Enrolling and Learning

1. **Browse Courses**

   - Go to "Explore" section
   - Filter by category or difficulty
   - Use search bar for specific topics

2. **View Course Details**

   - Click on any course card
   - See chapters, topics, and duration
   - Watch course preview

3. **Enroll in Course**

   - Click "Enroll Now" button
   - Course added to "My Learning"

4. **Start Learning**

   - Go to "My Learning" section
   - Click on enrolled course
   - Select chapter to study
   - Watch videos and read content
   - Mark chapters as complete

5. **Track Progress**
   - View progress percentage on course card
   - See completion status for each chapter
   - Celebrate when you reach 100%!

---

## 🔌 API Documentation

### Course Generation

**Endpoint:** `POST /api/generate-course`

**Request Body:**

```json
{
  "topic": "Introduction to Python",
  "description": "Learn Python basics",
  "level": "Beginner",
  "noOfChapters": 10,
  "category": "Programming",
  "includeVideo": true
}
```

**Response:**

```json
{
  "success": true,
  "course": {
    "courseName": "Introduction to Python Programming",
    "description": "Complete guide for beginners",
    "chapters": [
      {
        "chapterName": "Getting Started with Python",
        "about": "Introduction to Python syntax",
        "duration": "45 minutes",
        "topics": ["Variables", "Data Types", "Operators"]
      }
    ]
  }
}
```

### Chapter Content Generation

**Endpoint:** `POST /api/generate-content`

**Request Body:**

```json
{
  "chapterName": "Getting Started with Python",
  "topics": ["Variables", "Data Types", "Operators"]
}
```

**Response:**

```json
{
  "success": true,
  "content": "<h1>Getting Started with Python</h1><p>...</p>",
  "videos": [
    {
      "videoId": "xyz123",
      "title": "Python Variables Explained",
      "thumbnail": "https://..."
    }
  ]
}
```

---

## 🗄 Database Schema

### Users Table

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Courses Table

```sql
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  level VARCHAR(50) NOT NULL,
  course_json JSONB NOT NULL,
  created_by VARCHAR(255) NOT NULL,
  banner TEXT,
  publish BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**course_json structure:**

```json
{
  "courseName": "string",
  "description": "string",
  "chapters": [
    {
      "chapterName": "string",
      "about": "string",
      "duration": "string",
      "topics": ["string"],
      "content": "string (HTML)",
      "videoId": "string"
    }
  ]
}
```

### Enrollments Table

```sql
CREATE TABLE enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  completed_chapters INTEGER[] DEFAULT '{}',
  enrolled_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, course_id)
);
```

**Relationships:**

- One user can create many courses (1:N)
- One user can enroll in many courses (N:M via enrollments)
- One course can have many enrollments (1:N)

---

## 🚧 Roadmap

### Version 1.0

- [x] Complete authentication system with Clerk
- [x] AI course generation pipeline
- [x] Content creation and video integration
- [x] Database schema and ORM setup
- [x] Enrollment and progress tracking
- [x] Responsive UI with dark theme
- [x] Search and exploration features

### Future Enhancements

- [ ] Admin Dashboard
- [ ] Quiz generation for knowledge assessment
- [ ] Discussion forums for peer interaction
- [ ] Advanced analytics dashboard for instructors
- [ ] Certificate generation upon course completion

---
