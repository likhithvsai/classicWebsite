document.addEventListener('DOMContentLoaded', () => {
    const welcomeMessage = document.getElementById('welcomeMessage');
    const logoutButton = document.getElementById('logoutButton');
    const confettiContainer = document.querySelector('.confetti-container');

    // Check for logged-in user in sessionStorage
    const loggedInUser = sessionStorage.getItem('loggedInUserFirstName');

    if (loggedInUser) {
        welcomeMessage.textContent = `Welcome, ${loggedInUser}!`;
    } else {
        // If no user is logged in, redirect to the login page
        alert("You are not logged in. Redirecting to login page.");
        window.location.href = 'index.html';
        return; // Stop further execution
    }

    // Logout functionality
    logoutButton.addEventListener('click', () => {
        sessionStorage.removeItem('loggedInUserFirstName');
        alert("You have been logged out.");
        window.location.href = 'index.html';
    });

    // --- Celebration Confetti ---
    const confettiCount = 150;
    const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800'];

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = `${Math.random() * 100}vw`;
        // Start above the screen at various negative heights
        confetti.style.top = `${-20 - (Math.random() * 80)}vh`;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        // Vary animation delay and duration for a more random effect
        confetti.style.animationDelay = `${Math.random() * 2}s`;
        confetti.style.animationDuration = `${3 + Math.random() * 3}s`;
        confettiContainer.appendChild(confetti);
    }
});

