
// BOOKING FORM VALIDATION

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get form values

        const name = document.getElementById("name").value;

        const email = document.getElementById("email").value;

        const phone = document.getElementById("phone").value;

        const checkin = document.getElementById("checkin").value;

        const checkout = document.getElementById("checkout").value;

        const room = document.getElementById("room").value;

        const guests = document.getElementById("guests").value;

        // Check customer name

        if (name.trim() === "") {
            alert("Please enter your name");
            return;
        }

        // Check email

        if (email.trim() === "") {
            alert("Please enter your email");
            return;
        }

        // Check phone number

        if (phone.trim() === "") {
            alert("Please enter your phone number");
            return;
        }

        // Check dates

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const checkInDate = new Date(checkin + "T00:00:00");

        const checkOutDate = new Date(checkout + "T00:00:00");

        if (!checkin || checkInDate < today) {
            alert("Please select a valid check-in date");
            return;
        }

        if (!checkout || checkOutDate <= checkInDate) {
            alert("Check-out date must be after check-in date");
            return;
        }

        // Check room type

        if (room === "") {
            alert("Please select a room");
            return;
        }

        // Check number of guests

        if (guests < 1 || guests > 10) {
            alert("Please enter guests between 1 and 10");
            return;
        }

        // Success message

        alert("Your booking form is valid!");

        bookingForm.reset();

    });

}
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (!name || !email || !password || !confirmPassword) {
            alert("Please fill in all fields.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (password.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        alert("Registration successful!");

        registerForm.reset();
    });
}
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        if (!email || !password) {
            alert("Please enter your email and password.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (password.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        alert("Login form validation successful!");

        loginForm.reset();
    });
}