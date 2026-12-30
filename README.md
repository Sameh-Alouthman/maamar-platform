# Maamar Platform 🏠

A full-stack real estate platform built with the MERN stack.

## 📌 Features

- 🏡 Property listing and browsing
- 🔍 Search and filtering by price, location, and more
- 🧑‍💼 User registration and login
- 💬 Contact sellers via email
- 🛠️ Admin dashboard to manage properties
- Home services: users can request services such as carpentry, metalwork and plumbing, and each request is routed to the relevant tradespeople.

## ⚙️ Tech Stack

- **Frontend:** React, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Auth:** JWT (JSON Web Tokens)
- **Email:** Nodemailer

## 🚀 How to Run Locally

```bash
# Clone the repository
git clone https://github.com/Sameh-Alouthman/maamar-platform.git

# Navigate to the project
cd maamar-platform

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install

# Run backend
cd ../server
npm run dev

# In a new terminal, run frontend
cd ../client
npm start
