document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("form");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const username = document.getElementById("Name-input");
        const password = document.getElementById("password-input");

        const firstname = document.getElementById("Firstname-input");
        const lastname = document.getElementById("Lastname-input");

        if (firstname && lastname) {
            if (firstname.value.trim() === "") {
                alert("First name is required");
                return;
            }

            if (lastname.value.trim() === "") {
                alert("Last name is required");
                return;
            }

            if (username.value.trim() === "") {
                alert("Username is required");
                return;
            }

            if (password.value.trim() === "") {
                alert("Password is required");
                return;
            }

            if (password.value.length < 8) {
                alert("Password must be at least 8 characters long");
                return;
            }

            localStorage.setItem("username", username.value);
            localStorage.setItem("password", password.value);

            alert("Signup successful!");
            window.location.href = "login.html";
        }

        else {
            const savedUsername = localStorage.getItem("username");
            const savedPassword = localStorage.getItem("password");

            if (username.value.trim() === "" || password.value.trim() === "") {
                alert("Please fill in all fields");
                return;
            }

            if (
                username.value === savedUsername &&
                password.value === savedPassword
            ) {
                alert("Login successful!");
                window.location.href = "products.html";
            } else {
                alert("Invalid username or password");
            }
        }
    });
});