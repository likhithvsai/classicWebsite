document.addEventListener('DOMContentLoaded', () => {
    const signInForm = document.getElementById('signInForm');
    const signUpForm = document.getElementById('signUpForm');
    const showSignUp = document.getElementById('showSignUp');
    const showSignIn = document.getElementById('showSignIn');

    // --- Toggle between Sign In and Sign Up forms ---
    showSignUp.addEventListener('click', (e) => {
        e.preventDefault();
        signInForm.classList.add('hidden');
        signUpForm.classList.remove('hidden');
    });

    showSignIn.addEventListener('click', (e) => {
        e.preventDefault();
        signUpForm.classList.add('hidden');
        signInForm.classList.remove('hidden');
    });

    // --- Sign Up Logic ---
    signUpForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const email = document.getElementById('signUpEmail').value;
        const password = document.getElementById('signUpPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        // Retrieve existing users from localStorage or initialize an empty array
        const users = JSON.parse(localStorage.getItem('users')) || [];

        // Check if the email is already registered
        const userExists = users.some(user => user.email === email);
        if (userExists) {
            alert("An account with this email already exists.");
            return;
        }

        // Add new user to the array
        const newUser = { firstName, lastName, email, password };
        users.push(newUser);

        // Save the updated users array back to localStorage
        localStorage.setItem('users', JSON.stringify(users));

        alert("Sign up successful! Please sign in.");
        signUpForm.reset(); // Clear the form
        
        // Switch to the sign-in form
        signUpForm.classList.add('hidden');
        signInForm.classList.remove('hidden');
    });

    // --- Sign In Logic ---
    signInForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('signInEmail').value;
        const password = document.getElementById('signInPassword').value;

        // Retrieve users from localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];

        // Find a user with matching credentials
        const user = users.find(user => user.email === email && user.password === password);

        if (user) {
            alert(`Welcome back, ${user.firstName}! Login successful.`);
            // Here you would typically redirect to a dashboard or another page
            // For example: window.location.href = '/dashboard.html';
            signInForm.reset();
            sessionStorage.setItem('loggedInUserFirstName', user.firstName);

            // Redirect to the welcome page on successful login
            window.location.href = 'welcome.html';
        } else {
            alert("Invalid email or password. Please try again.");
        }
    });
});

