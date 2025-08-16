// Switch Forms
const sign_in_btn = document.getElementById("sign-in-btn");
const sign_up_btn = document.getElementById("sign-up-btn");
const container = document.querySelector(".container");

sign_up_btn.addEventListener("click", () => container.classList.add("sign-up-mode"));
sign_in_btn.addEventListener("click", () => container.classList.remove("sign-up-mode"));

// Helper: Show Notification
function showMessage(message, type = "success") {
    const msg = document.createElement("div");
    msg.textContent = message;
    msg.style.position = "fixed";
    msg.style.top = "20px";
    msg.style.right = "20px";
    msg.style.background = type === "success" ? "#00c896" : "#e74c3c";
    msg.style.color = "#fff";
    msg.style.padding = "12px 18px";
    msg.style.borderRadius = "8px";
    msg.style.fontSize = "14px";
    msg.style.fontWeight = "500";
    msg.style.zIndex = "9999";
    msg.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
    msg.style.opacity = "0";
    msg.style.transition = "opacity 0.3s ease, transform 0.3s ease";
    msg.style.transform = "translateY(-20px)";
    document.body.appendChild(msg);

    // Animate
    setTimeout(() => {
        msg.style.opacity = "1";
        msg.style.transform = "translateY(0)";
    }, 50);

    setTimeout(() => {
        msg.style.opacity = "0";
        msg.style.transform = "translateY(-20px)";
        setTimeout(() => msg.remove(), 300);
    }, 2500);
}

// LocalStorage Functions
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// Utility: Email & Phone Validation
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function isValidPhone(phone) {
    return /^[0-9]{10,15}$/.test(phone); // من 10 لـ 15 رقم
}

// Hash Password (بسيطة - للتجربة فقط، الأفضل bcrypt في السيرفر)
function hashPassword(password) {
    return btoa(password); // Base64 encoding
}

// Sign Up
function signUp() {
    let name = document.getElementById("signup-name").value.trim();
    let email = document.getElementById("signup-email").value.trim().toLowerCase();
    let phone = document.getElementById("signup-phone").value.trim();
    let password = document.getElementById("signup-password").value;
    let confirm = document.getElementById("signup-confirm").value;

    if (!name || !email || !phone || !password || !confirm) {
        return showMessage("⚠️ Please fill all fields.", "error");
    }
    if (!isValidEmail(email)) {
        return showMessage("⚠️ Invalid email format.", "error");
    }
    if (!isValidPhone(phone)) {
        return showMessage("⚠️ Enter a valid phone number.", "error");
    }
    if (password !== confirm) {
        return showMessage("⚠️ Passwords do not match.", "error");
    }
    if (password.length < 8) {
        return showMessage("⚠️ Password must be at least 8 characters.", "error");
    }

    let users = getUsers();
    if (users.find(u => u.email === email)) {
        return showMessage("⚠️ Email already exists!", "error");
    }

    users.push({ name, email, phone, password: hashPassword(password) });
    saveUsers(users);
    localStorage.setItem("currentUser", email);

    showMessage("✅ Account created successfully!");

    // Clear form
    document.querySelector(".sign-up-form").reset();

    setTimeout(() => window.location.href = "index.html", 1200);
}

// Sign In
function signIn() {
    let email = document.getElementById("login-email").value.trim().toLowerCase();
    let password = document.getElementById("login-password").value;

    let users = getUsers();
    let user = users.find(u => u.email === email && u.password === hashPassword(password));

    if (user) {
        localStorage.setItem("currentUser", email);
        showMessage("✅ Login successful!");
        document.querySelector(".sign-in-form").reset();
        setTimeout(() => window.location.href = "index.html", 1000);
    } else {
        showMessage("❌ Invalid email or password.", "error");
    }
}
