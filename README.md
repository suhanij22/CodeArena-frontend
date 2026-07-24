# 🚀 LeetCode Clone - Frontend

A modern, full-stack online coding platform inspired by **LeetCode**, built using **React**, **Redux Toolkit**, and **Tailwind CSS**. The platform enables users to solve coding problems, submit solutions in multiple programming languages, track their progress, and receive AI-powered coding assistance.

> This repository contains the **Frontend** of the application.

---

## 🌐 Live Demo

🔗 https://leetcode-clone-frontend-mu.vercel.app/

> **Backend Repository:** *(Add your backend GitHub link here)*

---

# 📖 About the Project

This project replicates the core functionality of an online coding platform where users can:

- Create an account and securely log in.
- Browse coding problems.
- Solve problems directly in the browser.
- Submit code in multiple programming languages.
- View submission results.
- Track solved problems.
- Receive AI-powered hints and explanations.
- Administrators can create and manage coding problems.

The frontend is built with a strong focus on:

- Clean UI
- Responsive Design
- Modular Components
- State Management
- Secure Authentication
- Smooth User Experience

---

# ✨ Features

## 👤 Authentication

- User Registration
- Secure Login
- JWT Authentication
- Persistent Login
- Logout Functionality
- Protected Routes

---

## 📝 Coding Problems

- Browse all coding problems
- View detailed problem statements
- Difficulty badges
- Problem tags
- Example test cases
- Hidden test cases handled securely by backend

---

## 💻 Online Code Editor

- Monaco Editor Integration
- Multiple Programming Languages
- Starter Code
- Custom Input Support
- Clean Coding Environment

---

## ⚡ Code Submission

- Submit code directly from the editor
- Real-time submission status
- Display Accepted/Wrong Answer/Compilation Error
- View submission history

---

## 🤖 AI Coding Assistant

Integrated AI assistant that can:

- Explain problem statements
- Clarify coding concepts
- Give algorithm hints
- Explain time complexity
- Guide users without directly revealing solutions

---

## 📊 User Dashboard

- Solved Problems
- Submission Tracking
- Authentication State Management

---

## 🛠 Admin Panel

Authorized administrators can:

- Create new coding problems
- Add starter code
- Upload reference solutions
- Manage visible & hidden test cases
- Upload solution videos

---

## 📱 Responsive UI

Fully responsive interface built using:

- Tailwind CSS
- DaisyUI

Works across:

- Desktop
- Tablet
- Mobile

---

# 🏗 Tech Stack

## Frontend

- React
- React Router
- Redux Toolkit
- React Hook Form
- Zod
- Axios
- Tailwind CSS
- DaisyUI
- Monaco Editor
- Lucide React

---

# 📂 Folder Structure

```
src
│
├── components
│   ├── Login
│   ├── Signup
│   ├── HomePage
│   ├── CodePage
│   ├── AdminPanel
│   ├── Navbar
│   ├── ChatAI
│   └── ...
│
├── utils
│   ├── axiosClient
│   └── constants
│
├── store
│
├── authSlice.js
│
├── App.jsx
│
└── main.jsx
```

---

# 🔐 Authentication Flow

1. User registers.
2. Backend validates credentials.
3. JWT Token is generated.
4. Token is stored securely.
5. Redux manages authentication state.
6. Protected routes become accessible after login.

---

# 🎨 UI Highlights

- Modern Dark Theme
- Clean Navigation
- Interactive Problem Interface
- Monaco Code Editor
- Responsive Layout
- Toast Notifications
- Loading States
- Form Validation
- Error Handling

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/<your-username>/leetcode-clone-frontend.git
```

Move into project

```bash
cd leetcode-clone-frontend
```

Install dependencies

```bash
npm install
```

Start development server

```bash
npm run dev
```

---

# 🔧 Environment Variables

Create a `.env` file inside the root directory.

```env
VITE_BACKEND_URL=your_backend_url
```

Example

```env
VITE_BACKEND_URL=http://localhost:3000
```


# 🚀 Future Improvements

- Coding Contests
- Leaderboards
- Discussion Forum
- User Profiles
- Company-wise Questions
- Editorial Section
- Dark/Light Theme Toggle
- Code Execution Analytics
- Friend System
- Notifications

---

# 📚 What I Learned

While building this project, I gained practical experience in:

- React Architecture
- Redux Toolkit
- Authentication using JWT
- Protected Routes
- Form Validation with Zod
- REST API Integration
- State Management
- Monaco Editor Integration
- AI Chat Integration
- Deployment using Vercel
- Error Handling
- Building Production-ready React Applications

---

# 🤝 Backend Repository

This frontend communicates with a separate backend service.

👉 **Backend Repository:**  
(Add Backend GitHub Repository Link)

---

# 👩‍💻 Author

**Suhani Jain**

B.Tech Information Technology  
Kamla Nehru Institute of Technology

GitHub: https://github.com/suhanij22

---

## ⭐ If you like this project, consider giving it a star!