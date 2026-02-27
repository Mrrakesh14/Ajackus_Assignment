#  GenAI Blog Application

A full-stack blog application that allows users to create, edit, delete, and view blog posts with **AI-powered content suggestions** using **Google Gemini AI**.

This project was built as part of the **Ajackus Software Engineer Assignment**.

---

#  Tech Stack

## Frontend
- React.js
- Tailwind CSS
- React Router
- Axios

## Backend
- Node.js
- Express.js
- SQLite

## AI Integration
- Google Gemini (Generative AI)

---

# Features

✅ Create blog posts  
✅ Edit and delete blog posts  
✅ View all blogs and blog details  
✅ AI-generated related topics and intro paragraphs  
✅ Modern UI with glassmorphism and RGB background  
✅ Responsive design  

---

#  Where Gemini AI is Used

Gemini AI is integrated in the backend to generate:

- Related blog topics
- Introductory paragraph suggestions

When a user writes a blog and clicks **Generate AI Suggestions**, the frontend sends the title and content to the backend API:

POST /api/ai-suggestions

The backend then sends this data to **Google Gemini API** and returns the AI-generated response to the frontend.

---
# gemini respo
POST /api/ai-suggestions
{
  "title": "How to build a web app",
  "content": "In this article..."
}
