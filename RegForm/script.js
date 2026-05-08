 document.getElementById("registrationForm").addEventListener("submit", function (event) {
        event.preventDefault();

        var fullName        = document.getElementById("Fullname").value.trim();
        var email           = document.getElementById("email").value.trim();
        var password        = document.getElementById("password").value;
        var confirmPassword = document.getElementById("confirmPassword").value;
        var age             = parseInt(document.getElementById("age").value);

        // Full Name: must not be empty and must have at least 2 words
        if (fullName === "" || fullName.split(" ").length < 2) {
            alert("Full Name must not be empty and must contain at least 2 words.");
            return;
        }

        // Email: must follow a valid email format
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Please enter a valid email address (e.g. example@domain.com).");
            return;
        }

        // Password: at least 8 characters, one uppercase, one number, one special character
        if (password.length < 8) {
            alert("Password must be at least 8 characters long.");
            return;
        }
        if (!/[A-Z]/.test(password)) {
            alert("Password must contain at least one uppercase letter.");
            return;
        }
        if (!/[0-9]/.test(password)) {
            alert("Password must contain at least one number.");
            return;
        }
        if (!/[^A-Za-z0-9]/.test(password)) {
            alert("Password must contain at least one special character (e.g. @, #, !).");
            return;
        }

        // Confirm Password: must match password
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        // Age: must be 18 or older
        if (isNaN(age) || age < 18) {
            alert("You must be 18 or older to register.");
            return;
        }

        // All inputs are valid
        alert("Success! Your registration was successful. Welcome, " + fullName.split(" ")[0] + "!");
        event.target.reset();
        });