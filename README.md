# React Account Management App

## Project Overview

This project is a full-stack React application that allows users to create and manage their accounts. It includes user registration, login, and account information editing features. The backend is built using Node.js and Express, and stores user data securely in MongoDB with password hashing.

The app uses Bootstrap 5 for styling and provides a clean, responsive user interface.

---

## Features

- User Registration with email, name, and password
- User Login with email and password authentication
- View and Update Account Information (name and email)
- Passwords securely hashed with bcrypt
- Input validation and error handling on both frontend and backend
- Session persistence using localStorage
- Responsive UI built with Bootstrap 5

---

## Tech Stack

- **Frontend:** React 18, Bootstrap 5, Fetch API
- **Backend:** Node.js, Express
- **Database:** MongoDB (local or Atlas) with Mongoose ORM
- **Security:** bcrypt for password hashing

---

## Installation and Setup

### Prerequisites

- Node.js (v14+ recommended)
- MongoDB installed locally or accessible via cloud
- npm (comes with Node.js)
  
### Backend Setup

1. Navigate to the `backend` folder:cd backend
2. Install dependencies:npm install
3. Ensure your MongoDB server is running locally or update the connection URI in `server.js`.
4. Start the backend server: npm start

The backend API will be running on `http://localhost:5000`.

---

### Frontend Setup

1. Navigate to the `frontend` folder:cd frontend
2. Install dependencies:npm install
3. Start the React development server:npm start
4. The frontend app will open at `http://localhost:3000`.

---

## Usage

- Open the web app in your browser.
- Register a new account with your name, email, and password.
- Login with your registered credentials.
- View and edit your account details in the account section.
- Use the Logout button to end your session.

---

## Folder Structure

The frontend app will open at `http://localhost:3000`.

---

## Usage

- Open the web app in your browser.
- Register a new account with your name, email, and password.
- Login with your registered credentials.
- View and edit your account details in the account section.
- Use the Logout button to end your session.

---

## Folder Structure

react-account-app/
│
├── backend/ # Backend Node.js + Express API
│ ├── server.js # Application entry point and API routes
│ ├── models/ # Mongoose schemas (User)
│ ├── package.json
│ └── ...
│
├── frontend/ # React frontend app
│ ├── src/
│ │ ├── components/ # React components (Login, Register, Account, Navbar)
│ │ ├── api.js # Centralized API call functions
│ │ ├── App.js
│ │ └── index.js
│ ├── package.json
│ └── ...
│
└── README.md # This Readme file

---

## Future Improvements

- Add JWT-based authentication for better security and state management.
- Implement password reset via email verification.
- Enhance UI with animations and better responsiveness.
- Deploy backend and frontend to cloud platforms for live demo.
- Add unit and integration tests for reliability.

---

## Contact

If you have any questions or feedback, feel free to reach out.


*This project was built as part of an internship practical task, demonstrating full-stack React and Node.js skills.*







