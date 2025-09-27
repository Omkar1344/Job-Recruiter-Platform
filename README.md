# 🚀 Recruitify - Job Portal

Welcome to **Recruitify**, a modern job portal for recruiters and job seekers! This project is built with a full-stack architecture using Node.js, Express, MongoDB, and React + Vite.

---

## 🏗️ Project Structure

```
backend/
  controllers/
  models/
  routes/
  middleware/
  utils/
  config/
  server.js
  package.json
frontend/
  src/
    components/
    pages/
    services/
    assets/
  public/
  index.html
  package.json
  vite.config.js
```

---

## 👤 Roles & Features

### 👨‍💼 Recruiter (Admin)
- Create, update, and manage jobs
- Track and review job applications
- Update own profile
- Cannot apply for jobs

### 🙋‍♂️ Job Seeker (User)
- View jobs and job details
- Apply for jobs (with resume upload)
- Track application status (Pending/Reviewed)
- Update own profile
- Cannot create jobs

---

## 🔒 Role-Based Access Control
- All routes and UI elements are protected based on user role
- Recruiters and job seekers see only relevant actions
- Secure authentication with JWT and HTTP-only cookies

---

## 🖥️ Tech Stack
- **Frontend:** React, Vite, Axios
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Authentication:** JWT, Cookies
- **File Uploads:** Multer (for resumes)

---

## 📦 Setup & Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd COBLIN
```

### 2. Install dependencies
```bash
cd backend
npm install
cd ../frontend
npm install
```

### 3. Configure environment variables
- Create a `.env` file in `backend/` with your MongoDB URI and JWT secrets

### 4. Start the servers
```bash
# In backend/
npm run dev
# In frontend/
npm run dev
```

---

## ✨ Screenshots

> _Add screenshots of your UI here for a more visual README!_

---

## 📝 API Endpoints

### Auth
- `POST /api/auth/register` - Register (role: user/admin)
- `POST /api/auth/login` - Login

### Jobs
- `GET /api/jobs` - List jobs
- `POST /api/jobs` - Create job (admin only)

### Applications
- `POST /api/applications` - Apply for job (user only)
- `GET /api/applications` - List applications (admin only)
- `PUT /api/applications/:id` - Update application status (admin only)

### Profile
- `GET /api/users/profile` - Get profile
- `PUT /api/users/profile` - Update profile

---

## 🛡️ Security & Best Practices
- Passwords are hashed with bcrypt
- JWT tokens for authentication
- Role-based route protection
- Secure file uploads

---

## 💡 Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

---

## 📄 License
This project is licensed under the MIT License.

---

## 🤝 Contact
For questions or feedback, reach out via [GitHub Issues](https://github.com/your-repo/issues) or email.

---

Made with ❤️ by your team!
