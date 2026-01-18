# 💬 Chat App (React + Next.js)

A modern chat interface built with **Next.js (App Router)**, **React Context**, **TypeScript**, and **TailwindCSS**.
This project focuses on clean architecture, strong typing, and a polished UI inspired by **Instagram Direct Messages**.

---

## ✨ Features

* 👤 User name input before entering the chat
* 💬 Chat interface with message bubbles
* 🎨 Instagram-style gradient for your messages
* ⬅️ Messages from other users aligned to the left
* ➡️ Your messages aligned to the right
* 🟢 Online indicator in the chat header
* ⌨️ Send messages using the **Enter** key
* 🧠 Global state using **React Context + Reducer**
* 🌙 Fully styled for **dark mode**

---

## 🖼️ Screenshots

### User name input

![User name input](./public/screenshots/name-input.png)

### Chat interface

![Chat interface](./public/screenshots/chat.png)

> ℹ️ Place your screenshots inside `public/screenshots/`

---

## 🛠️ Tech Stack

* **Next.js** (App Router)
* **React**
* **TypeScript**
* **Tailwind CSS**
* **Context API + useReducer**

---

## 📂 Project Structure

```bash
src/
├── app/                # Next.js app router
├── components/         # UI components (Chat, ChatMessage, ChatInput, NameInput)
├── contexts/           # UserContext & ChatContext
├── reducers/           # Chat reducer
├── types/              # Shared TypeScript types
└── styles/             # Global styles (Tailwind)
```

---

## 🚀 How to Run the Project

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/chat-app.git
cd chat-app
```

### 2️⃣ Install dependencies

```bash
npm install
# or
yarn install
```

### 3️⃣ Run the development server

```bash
npm run dev
# or
yarn dev
```

### 4️⃣ Open in your browser

```
http://localhost:3000
```

---

## 🧠 How It Works

### User Flow

1. User enters their name
2. Name is stored globally using `UserContext`
3. Chat UI is rendered after the name is set
4. Messages are handled by `ChatContext` using a reducer
5. Messages are displayed as chat bubbles

---

## 📌 Contexts Overview

### UserContext

* Stores the current user name
* Provides `useUser()` hook

### ChatContext

* Stores chat history
* Handles adding messages
* Provides `useChat()` hook

Both hooks **throw an error** if used outside their providers — ensuring safe usage.

---

## 🎨 UI & Design Decisions

* Inspired by **Instagram Direct Messages**
* Gradient messages for the current user
* Soft borders and glassmorphism effects
* Responsive layout with Tailwind utilities

---

## 🔮 Future Improvements

* 🗑️ Delete / edit messages
* ✏️ Typing indicator
* ⏱️ Message timestamps
* 💾 Persist messages with localStorage or database
* 📱 Mobile gestures (long press, swipe)

---

## 📄 License

This project is open-source and free to use for learning and experimentation.

---

## 👨‍💻 Author

Developed by **João Gabriel Póvoa**
Feel free to improve, fork, and experiment 🚀
