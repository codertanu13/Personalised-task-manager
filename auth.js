// Toggle between Login and Signup tabs
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

loginTab.addEventListener('click', () => {
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
    loginForm.classList.add('active');
    signupForm.classList.remove('active');
});

signupTab.addEventListener('click', () => {
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
    signupForm.classList.add('active');
    loginForm.classList.remove('active');
});

// Fetch and normalize users from localStorage
let users = JSON.parse(localStorage.getItem('users')) || [];
users.forEach(u => u.email = (u.email || "").toLowerCase());
localStorage.setItem('users', JSON.stringify(users));

// Signup functionality
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const photoInput = document.getElementById('signupPhoto').value.trim();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim().toLowerCase();
    const password = document.getElementById('signupPassword').value.trim();

    // Refresh users from localStorage in case updated in another tab
    users = JSON.parse(localStorage.getItem('users')) || [];
    users.forEach(u => u.email = (u.email || "").toLowerCase());

    // Check if email already exists
    const existingUser = users.find(u => u.email === email);
    if(existingUser) return alert("Email already registered. Please login.");

    // Default photo if not provided
    const defaultPhoto = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`;
    const newUser = {
        id: Date.now(),
        photo: photoInput || defaultPhoto,
        name,
        email,
        password
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // Auto-login after signup
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    window.location.href = 'index.html';
});

// Login functionality
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value.trim();

    // Fetch latest users and normalize emails
    const currentUsers = JSON.parse(localStorage.getItem('users')) || [];
    currentUsers.forEach(u => u.email = (u.email || "").toLowerCase());

    if(currentUsers.length === 0) return alert("No users found. Please sign up first.");

    // Find user with exact email and password
    const user = currentUsers.find(u => u.email === email && (u.password || "").trim() === password);

    if(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'index.html';
    } else {
        alert("Invalid email or password. Please check your credentials or sign up if new.");
    }
});