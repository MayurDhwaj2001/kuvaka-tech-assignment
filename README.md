# Gemini Frontend Clone - Kuvaka Tech Assignment

This project is a fully functional, responsive, and visually appealing frontend for a Gemini-style conversational AI chat application, built as a part of the frontend developer assignment for Kuvaka Tech.

**Live Demo URL:** https://kuvaka-tech-assignment-4jkj.onrender.com

---

## Features

- **Authentication:** Simulated OTP login/signup with country code selection.
- **Chatroom Management:** Create and delete chatrooms with toast notifications.
- **Real-time Chat UI:** User and simulated AI messages, timestamps, and typing indicators.
- **Image Uploads:** Client-side image preview before sending.
- **Infinite Scroll:** Simulated reverse infinite scroll to load older messages.
- **Global UX:** Dark Mode, debounced search for chatrooms, loading skeletons, and more.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Form Handling:** React Hook Form + Zod
- **Deployment:** Vercel

---

## Setup and Run Instructions

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/MayurDhwaj2001/kuvaka-tech-assignment.git
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd kuvaka-tech-assignment
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```
4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Implementation Details

### **Form Validation**

Form validation is handled using **React Hook Form** for managing form state and **Zod** for schema validation. The schema is defined in `src/lib/schemas.ts` and ensures that inputs like phone numbers and country codes meet specific criteria before submission.

### **AI Response Throttling**

AI responses are simulated using `setTimeout` within the chat page component. A `isTyping` state is used to display a loading indicator, creating a more natural, delayed "thinking" effect.

### **Infinite Scroll & Pagination**

Reverse infinite scroll is simulated on the client side. An `IntersectionObserver` is placed at the top of the chat list. When it becomes visible, it would trigger a function to fetch and prepend the next page of older messages from a dummy data source. Client-side pagination is managed by slicing this dummy data array.

---

## Folder Structure

```
/src
├── /app (Routing)
├── /components (Reusable React components)
│   ├── /ui (Buttons, Skeletons)
│   ├── /auth (LoginForm)
│   ├── /chat (Message, MessageInput)
│   └── /layout (Sidebar, ThemeToggle)
├── /hooks (Custom hooks like useDebounce)
├── /lib (Utility functions and Zod schemas)
└── /store (Zustand global state)
```
