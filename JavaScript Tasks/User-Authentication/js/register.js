
const registerForm = document.querySelector("#registerForm");

const fullName = document.querySelector("#fullName");
const username = document.querySelector("#username");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");

const formMessage = document.querySelector("#formMessage");

// DOM method and selector demonstration.
function showError(id, message) {
    const input = document.getElementById(id);
    const error = document.getElementById(id + "Error");

    error.textContent = message;
    input.classList.toggle("invalid", Boolean(message));
}

// Attribute event functions.
function highlightField(input) {
    input.style.backgroundColor = "#8b7cff18";
}

function resetField(input) {
    input.style.backgroundColor = "";
}

// Property event approach.
username.onchange = function () {
    this.value = this.value.trim();
};

// Keyboard event.
password.addEventListener("keyup", function () {
    if (this.value.length > 0 && this.value.length < 6) {
        showError("password", "Password needs at least 6 characters.");
    } else {
        showError("password", "");
    }
});

// Mouse events.
document.querySelector(".logo").addEventListener("mouseenter", function () {
    this.style.transform = "rotate(-8deg)";
});

document.querySelector(".logo").addEventListener("mouseleave", function () {
    this.style.transform = "none";
});

// Form event.
registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = fullName.value.trim();
    const user = username.value.trim();
    const mail = email.value.trim();
    const pass = password.value;
    const confirm = confirmPassword.value;

    let valid = true;

    ["fullName", "username", "email", "password", "confirmPassword"]
        .forEach(id => showError(id, ""));

    formMessage.textContent = "";
    formMessage.className = "message";

    if (name.length < 2) {
        showError("fullName", "Enter a valid full name.");
        valid = false;
    }

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(user)) {
        showError("username", "Use 3–20 letters, numbers or underscores.");
        valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
        showError("email", "Enter a valid email address.");
        valid = false;
    }

    if (pass.length < 6) {
        showError("password", "Password must have at least 6 characters.");
        valid = false;
    }

    if (pass !== confirm || confirm === "") {
        showError("confirmPassword", "Passwords do not match.");
        valid = false;
    }

    if (!valid) {
        formMessage.textContent = "Please correct the highlighted fields.";
        formMessage.classList.add("error");
        return;
    }

    // Retrieve existing user.
    const existing = localStorage.getItem("registeredUser");

    if (existing) {
        const oldUser = JSON.parse(existing);

        if (oldUser.username.toLowerCase() === user.toLowerCase()) {
            showError("username", "Username already exists.");
            formMessage.textContent = "Please choose another username.";
            formMessage.classList.add("error");
            return;
        }
    }

    // User object.
    const userData = {
        fullName: name,
        username: user,
        email: mail,
        password: pass
    };

    // Store registration details.
    localStorage.setItem("registeredUser", JSON.stringify(userData));

    // Demonstrate innerHTML and createElement.
    formMessage.innerHTML = "";

    const successMessage = document.createElement("span");
    successMessage.textContent = "Registration successful!";
    successMessage.className = "success";

    formMessage.appendChild(successMessage);

    // Demonstrate textContent.
    formMessage.textContent = "Registration successful! Redirecting...";

    setTimeout(function () {
        window.location.href = "login.html";
    }, 1000);

});

// Demonstration of Local Storage removal methods.
// These functions run only when explicitly called.
function removeRegisteredUser() {
    localStorage.removeItem("registeredUser");
}

function clearAllLocalStorage() {
    localStorage.clear();
}
