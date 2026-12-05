# My Journey Blog

A personal journey blog documenting my growth as a Computer Science student, from my first year in college to my On-the-Job Training (OJT) experience.

This blog shares my academic milestones, projects, challenges, lessons learned, and experiences that helped shape my skills and perspective as a future software developer.

## Features

- Academic journey organized from First Year to Fourth Year
- OJT experience stories and final reflection
- Photo galleries showcasing academic and internship memories
- About Me page
- Contact page with email, GitHub, and LinkedIn links
- Responsive layout for desktop and mobile
- Dark and light theme toggle
- Interactive visual effects and navigation
- Global website engagement statistics
- Unique browser visitor view counter
- Global like system with one like per browser visitor
- Visitor comment section with persistent Supabase storage
- Comment validation, profanity filtering, and submission cooldown

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- React Icons
- Motion
- OGL
- Supabase

## Getting Started

### Prerequisites

- Node.js
- npm
- Supabase account and project

### Installation

Clone the repository:

```bash
git clone https://github.com/geraldfranz/journey-blog.git
```

Navigate to the project folder:

```bash
cd journey-blog
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root and configure your Supabase project credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your Supabase project URL and publishable key.

**Never commit your environment file or expose secret service-role keys in frontend code.**

### Run the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Available Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the development server     |
| `npm run build`   | Build the project for production |
| `npm run lint`    | Check code for linting issues    |
| `npm run preview` | Preview the production build     |

## Project Structure

```text
journey-blog/
├── public/                  # Static assets
├── src/
│   ├── assets/              # Images and other assets
│   ├── components/
│   │   ├── layout/          # Main layout components
│   │   ├── navigation/      # Sidebar and navigation
│   │   └── ui/              # Reusable UI components and effects
│   ├── features/
│   │   └── engagement/      # Views, likes, and comments functionality
│   │       ├── components/  # Engagement UI components
│   │       └── hooks/       # Engagement state and Supabase integration
│   ├── data/                # Blog journey content and mock data
│   ├── pages/               # Blog pages
│   ├── routes/              # Application routing
│   ├── lib/                 # Utilities and Supabase client
│   └── main.tsx             # Application entry point
├── index.html
├── package.json
└── vite.config.ts
```

## Deployment

This project is deployed using Vercel.

The production build is generated using:

```bash
npm run build
```

Configure the required Supabase environment variables in Vercel project settings before deployment.

## Purpose

This project serves as a personal academic journey blog and a reflection of my experiences, development, and learning throughout my Computer Science education and OJT.

Created by **Gerald Franz Berja**

Contact: gfranzb05@gmail.com
