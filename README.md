# 📝 TodoList Web App

A modern **TodoList web application** built with **Vue.js 3** and **Tailwind CSS v3**.  
This project uses **client-side state management only** (no backend or API).

---

## 🚀 Features

- 🔐 Client-side Login (no API)
- ➕ Add tasks
- ✏️ Edit tasks
- 🗑️ Delete tasks
- ⭐ Mark tasks as important
- ✅ Mark tasks as completed
- 📋 Task filters (All, Important, Completed)
- 🌙☀️ Dark & Light theme toggle
- 📱 Responsive UI

---

## 🛠️ Tech Stack

- **Vue.js 3** (Composition API)
- **Tailwind CSS v3**
- **TypeScript**
- **Pinia** (State Management)
- **Vue Router**
- **Prettier** (Code Formatter)
- **Vite**
- **pnpm**

---

## 📂 Project Structure

```bash
src/
├── assets/              # Styles & animations
├── components/          # Reusable components
├── stores/              # Pinia stores (tasks, theme, auth)
├── views/               # Pages (Login, Dashboard, etc.)
│   └── dashboard/
├── router/              # Route management
├── App.vue
└── main.ts
⚙️ Installation & Setup
1️⃣ Clone Repository
git clone https://github.com/vinaxixie/todolist.git
2️⃣ Go to Project Folder
cd todolist
3️⃣ Install Dependencies
pnpm install
4️⃣ Run Development Server
pnpm dev
Open in browser:

http://localhost:5173
🔐 Authentication Notes
Login is handled locally (client-side only)

No backend or API integration

Authentication state is managed using Pinia

🎨 Theme
Supports Dark Mode and Light Mode

Theme state is stored and managed with Pinia

🧪 Build for Production
pnpm build
📌 Notes
No API or database used

Suitable for learning:

Vue 3

Tailwind CSS

Pinia

TypeScript

Ideal for frontend practice or coursework

📄 License
This project is licensed under the MIT License.

👨‍💻 Author
Developed by Vinaxixie
