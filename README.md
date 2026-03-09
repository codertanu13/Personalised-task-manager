This Login & Signup System is a frontend authentication project built using HTML, CSS, and JavaScript, designed to demonstrate how a simple user authentication flow can be implemented using localStorage.

It allows users to register with name, email, password, and optional profile photo, and then login with secure email and
password validation. The system also supports auto-login after signup and persistent storage across browser sessions.

🚀 Live Demo

➡️ (Insert your deployed link here, e.g.)
https://codertanu13.github.io/login-signup/

🧠 Overview

This project demonstrates:

Frontend-only user authentication using localStorage

Form validation and user feedback for duplicate emails

Secure handling of email casing and password trimming

Default avatars for users without a profile photo

Tab-based Login / Signup UI for better user experience

It’s a lightweight authentication system useful for learning the principles of authentication without backend servers.

📌 Features

✔ User signup with name, email, password, and photo
✔ Prevents duplicate email registration
✔ Auto-login after signup
✔ Login with email and password validation
✔ Tab navigation between login and signup forms
✔ Stores users in localStorage for persistent sessions
✔ Default avatar generation if user doesn’t upload a photo

🛠 Built With

HTML5 – Form structure and layout

CSS3 – Responsive styling and tab switching

JavaScript – Form validation, localStorage handling, tab functionality

LocalStorage – Persistent client-side storage

📂 Folder Structure (example)
login-signup/
├─ index.html
├─ css/
│   └─ style.css
├─ js/
│   └─ script.js
└─ README.md
📌 How It Works

Signup Flow: Users fill in their name, email, password, and optional photo → system checks for duplicates → stores in localStorage → auto-login.

Login Flow: Users enter email and password → system validates against stored users → logs in and redirects to index.html.


Email normalization ensures case-insensitive login.

Password trimming avoids space mismatch errors.

🤝 Feedback & Contributions

This project is a learning tool for frontend authentication. Feedback, suggestions, or improvements (like inline error messages or password visibility toggles) are welcome via issues or pull requests.

👍 Credits & Inspiration

Inspired by real-world authentication flows and tutorials on using localStorage for client-side user management.
