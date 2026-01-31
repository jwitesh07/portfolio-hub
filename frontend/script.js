const API = "/api";


/* ---------- STATUS MESSAGE ---------- */
function showStatus(message, type = "success") {
  const box = document.getElementById("statusBox");
  if (!box) return;

  box.innerText = message;
  box.classList.remove("hidden", "msg-success", "msg-error");
  box.classList.add(type === "success" ? "msg-success" : "msg-error");

  setTimeout(() => {
    box.classList.add("hidden");
  }, 4000);
}


/* ---------- TAB SWITCH ---------- */
function switchTab(tab) {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  if (!loginForm || !registerForm) return;

  // use display instead of tailwind hidden to avoid conflicts
  if (tab === "login") {
    loginForm.style.display = "block";
    registerForm.style.display = "none";
  } else {
    loginForm.style.display = "none";
    registerForm.style.display = "block";
  }

  document.getElementById("loginTab").className =
    tab === "login"
      ? "tab-active w-1/2 py-2 rounded-lg"
      : "tab-inactive w-1/2 py-2 rounded-lg";

  document.getElementById("registerTab").className =
    tab === "register"
      ? "tab-active w-1/2 py-2 rounded-lg"
      : "tab-inactive w-1/2 py-2 rounded-lg";

  const box = document.getElementById("statusBox");
  if (box) box.classList.add("hidden");
}


/* ---------- REGISTER ---------- */
async function handleRegister(e) {
  e.preventDefault();

  try {
    const name = document.getElementById("register-name").value;
    const email = document.getElementById("register-email").value;
    const password = document.getElementById("register-password").value;

    const res = await fetch(API + "/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const d = await res.json();

    // ✅ success only if backend clearly says ok or created
    if (res.ok && (d.ok === true || d.created === true)) {

      showStatus(d.msg || "Registration successful", "success");

      setTimeout(() => {
        switchTab("login");
      }, 800);

    } else {
      // ❌ user exists / validation error / duplicate email
      showStatus(d.msg || "User already exists", "error");

      // stay on register tab — DO NOT switch
    }

  } catch (err) {
    showStatus("Server error during registration", "error");
    console.error(err);
  }
}


/* ---------- LOGIN ---------- */
async function handleLogin(e) {
  e.preventDefault();

  try {
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    const res = await fetch(API + "/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const d = await res.json();

    if (d.ok) {
      localStorage.token = d.token;
      showStatus("Login successful! Redirecting...", "success");

      setTimeout(() => {
        window.location = "portfolio.html";
      }, 1200);

    } else {
      showStatus(d.msg || "Invalid login credentials", "error");
    }

  } catch (err) {
    showStatus("Server error during login", "error");
    console.error(err);
  }
}


/* ---------- PROFILE ---------- */
async function loadProfile() {
  try {
    const res = await fetch(API + "/me", {
      headers: {
        Authorization: localStorage.token
      }
    });

    if (!res.ok) throw new Error("Unauthorized");

    const u = await res.json();

    // HERO
    const nameEl = document.getElementById("userName");
    const emailEl = document.getElementById("userEmail");
    const avatar = document.getElementById("avatar");
    const navName = document.getElementById("navName");

    if (nameEl) nameEl.innerText = u.name || "";
    if (emailEl) emailEl.innerText = u.email || "";
    if (navName) navName.innerText = u.name || "";

    if (avatar && u.name) {
      avatar.innerText = u.name[0].toUpperCase();
    }

  } catch (err) {
    console.error("Profile load failed:", err);
    localStorage.clear();
    window.location = "index.html";
  }
}



/* ---------- LOGOUT ---------- */
function logout() {
  localStorage.clear();
  window.location = "index.html";
}


/* ---------- DEFAULT TAB ---------- */
document.addEventListener("DOMContentLoaded", () => {

  // login page
  if (window.location.pathname.endsWith("index.html")) {
    switchTab("login");
    return;
  }

  // portfolio page
  if (window.location.pathname.includes("portfolio")) {
    if (localStorage.token) {
      loadProfile();
    } else {
      window.location = "index.html";
    }
  }
});

