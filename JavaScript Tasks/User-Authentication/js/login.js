
const loginForm = document.querySelector("#loginForm");

const username = document.querySelector("#username");
const password = document.querySelector("#password");
const formMessage = document.querySelector("#formMessage");

// Property event approach.
username.onchange = function () {
    this.value = this.value.trim();
};

// Keyboard event.
password.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        // Form submit event handles login.
    }
});

// Form event.
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const enteredUsername = username.value.trim();
    const enteredPassword = password.value;

    formMessage.textContent = "";
    formMessage.className = "message";

    if (!enteredUsername || !enteredPassword) {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.classList.add("error");
        return;
    }

    // Retrieve user details from Local Storage.
    const storedUser = localStorage.getItem("registeredUser");

    if (!storedUser) {
        formMessage.textContent = "No account found. Please register first.";
        formMessage.classList.add("error");
        return;
    }

    const user = JSON.parse(storedUser);

    // Validate login credentials.
    if (
        user.username === enteredUsername &&
        user.password === enteredPassword
    ) {

        // Create login session.
        sessionStorage.setItem(
            "loggedInUser",
            JSON.stringify({
                username: user.username,
                loginTime: new Date().toISOString()
            })
        );

        formMessage.textContent = "Login successful! Redirecting...";
        formMessage.classList.add("success");

        setTimeout(function () {
            window.location.href = "home.html";
        }, 700);

    } else {

        formMessage.textContent = "Invalid username or password.";
        formMessage.classList.add("error");

    }

});
