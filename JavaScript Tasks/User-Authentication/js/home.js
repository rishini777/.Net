
// Check whether a login session exists.
const sessionData = sessionStorage.getItem("loggedInUser");
const storedUser = localStorage.getItem("registeredUser");

// Prevent direct access without login.
if (!sessionData || !storedUser) {

    window.location.replace("login.html");

} else {

    const session = JSON.parse(sessionData);
    const user = JSON.parse(storedUser);

    // Verify that session belongs to registered user.
    if (session.username !== user.username) {

        sessionStorage.removeItem("loggedInUser");
        window.location.replace("login.html");

    } else {

        // Display personalized user details.
        document.querySelector("#welcomeHeading").textContent =
            "Welcome, " + user.fullName + "!";

        document.querySelector("#displayName").textContent =
            user.fullName;

        document.querySelector("#displayUsername").textContent =
            "@" + user.username;

        document.querySelector("#displayEmail").textContent =
            user.email;

        document.querySelector("#avatarInitials").textContent =
            user.fullName.charAt(0).toUpperCase();

        // Create a new DOM element.
        const status = document.createElement("p");

        status.textContent = "● Active Session";
        status.style.color = "#54d6a0";
        status.style.marginTop = "15px";

        document.querySelector(".dashboard").appendChild(status);

    }

}

// Logout click event.
const logoutButton = document.querySelector("#logoutButton");

logoutButton.addEventListener("click", function () {

    // Remove the login session.
    sessionStorage.removeItem("loggedInUser");

    // Clear session storage.
    sessionStorage.clear();

    // Redirect to login.
    window.location.replace("login.html");

});

// Mouse events.
logoutButton.onmouseenter = function () {
    this.style.transform = "translateY(-2px)";
};

logoutButton.onmouseleave = function () {
    this.style.transform = "none";
};
