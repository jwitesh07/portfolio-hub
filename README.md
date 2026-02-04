Portfolio Hub — Authentication & Portfolio Web Application

Portfolio Hub is a full-stack web application developed as part of a hiring assessment.
The application demonstrates user authentication (Register & Login) and a personal portfolio page that is accessible only after successful login.

The project focuses on clarity, correctness, functionality, and deployment, following industry-standard practices.

🚀 Live Deployment

🔗 Vercel Live URL:

https://portfolio-hkl0w7vt5-jwitesh-orugantis-projects.vercel.app



📌 Project Objective

The goal of this project is to:

Build a functional login & registration system

Store user data securely in MongoDB

Display a portfolio page after authentication

Ensure clean UI, smooth navigation, and responsiveness

Deploy the entire application on Vercel

✨ Key Features
🔐 Authentication (Landing Page)

Register with Name, Email, Password

Login using registered credentials

Real-time validation and feedback messages

Prevents empty inputs and invalid passwords

Duplicate user prevention

Login & Register available on the same page using tabs

👤 Portfolio Page

Accessible only after successful login

Displays:

Logged-in user name

Logged-in user email

Sections included:

About Me

Internship Experience

Technical Skills (animated progress bars)

Projects

Work Experience

Contact Section

Sticky navigation bar

Active section highlighting on scroll

Logout functionality (clears session)

📱 Responsive Design

Mobile-friendly UI

Tablet & desktop compatible

Built using Tailwind CSS utility classes

🧱 Tech Stack
Frontend:
HTML5

Tailwind CSS

Vanilla JavaScript

Responsive layout

Backend:
Node.js

Express.js

MongoDB (Atlas)

JWT Authentication

Deployment:

Vercel (Frontend + Serverless API)

MongoDB Atlas (Cloud Database)


portfolio-hub/
│
├── frontend/
│   ├── index.html          # Login & Register page
│   ├── portfolio.html      # Portfolio page (after login)
│   ├── script.js           # Frontend logic & API calls
│   └── style.css           # Custom styles
│
├── api/
│   └── index.js            # Express API (Vercel serverless)
│
├── db.js                   # MongoDB connection
├── package.json
├── package-lock.json
├── vercel.json
└── README.md
⚙️ Environment Variables

The following environment variables are configured in Vercel Dashboard → Project Settings → Environment Variables:

MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key

ui:
<img width="1361" height="1215" alt="image" src="https://github.com/user-attachments/assets/52bb6903-23c2-454f-9f69-becd490e63e3" />
<img width="700" height="591" alt="Screenshot 2026-02-04 at 7 10 59 PM" src="https://github.com/user-attachments/assets/6d710bca-1573-4c4b-b104-0b08d5568853" />
<img width="706" height="487" alt="Screenshot 2026-02-04 at 7 11 14 PM" src="https://github.com/user-attachments/assets/07dd32c7-b0fd-4930-804c-02e64b3e4899" />
<img width="702" height="630" alt="Screenshot 2026-02-04 at 7 11 28 PM" src="https://github.com/user-attachments/assets/14067843-7504-4e3e-b351-042d1a4be7be" />



