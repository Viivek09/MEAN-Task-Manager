Got it 👍
Here’s a **single clean README.md** (with badges included) you can directly paste into your GitHub repo:

---

````markdown
# 📝 MEAN Task Manager  

![MongoDB](https://img.shields.io/badge/MongoDB-4DB33D?style=for-the-badge&logo=mongodb&logoColor=white)  
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)  
![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)  
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)  
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)  

A **Task Management Web Application** built using the **MEAN Stack** (MongoDB, Express.js, Angular, Node.js).  
It allows users to manage tasks efficiently with authentication, CRUD operations, and a modern Angular frontend.  

---

## 🚀 Features  
- 🔐 **User Authentication** (JWT-based Login & Signup)  
- 👤 **User Profile Management**  
- ✅ **Task CRUD Operations** (Create, Read, Update, Delete)  
- 📌 **Task Board with Drag & Drop** (To-Do, In-Progress, Done)  
- 🔎 **Search & Filter Tasks**  
- 🛡️ **Protected Routes** (only logged-in users can manage tasks)  
- 🎨 **Responsive Angular Frontend**  

---

## 🛠️ Tech Stack  
- **Frontend:** Angular 17, Angular Material, Angular CDK  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (Mongoose ODM)  
- **Authentication:** JWT (JSON Web Token)  
- **Deployment:** Render (Backend) + Vercel/Netlify (Frontend)  

---

## ⚡ Getting Started  

### 1. Clone the Repository  
```bash
git clone https://github.com/<your-username>/mean-task-manager.git
cd mean-task-manager
````

### 2. Setup Backend

```bash
cd backend
cp .env.example .env   # Add MongoDB URI + JWT Secret
npm install
npm run dev
```

👉 Backend runs at **[http://localhost:5000](http://localhost:5000)**

### 3. Setup Frontend

```bash
cd frontend
npm install -g @angular/cli
npm install
ng serve
```

👉 Frontend runs at **[http://localhost:4200](http://localhost:4200)**

---

## 🌍 Deployment

### 🔹 Backend (Render)

1. Push code to GitHub
2. Create new service on **Render**
3. Set **Root Directory = backend**
4. Add environment variables (`MONGO_URI`, `JWT_SECRET`)
5. Build Command → `npm install`
6. Start Command → `npm run start`

### 🔹 Frontend (Vercel/Netlify)

1. Inside `frontend/`, build the Angular app:

   ```bash
   ng build --prod
   ```
2. Upload `dist/frontend` folder to **Vercel** or **Netlify**
3. Update `environment.prod.ts` to point API to backend URL

---

## 🎯 Why this Project?

This project demonstrates:

* ✅ Full-stack MEAN application development
* ✅ Secure authentication & authorization with JWT
* ✅ REST API design & integration
* ✅ Modern Angular UI with Material Design
* ✅ Deployment workflow (Backend + Frontend separately)

## 📜 License

This project is licensed under the MIT License.
