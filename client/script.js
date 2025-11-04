// Fade-in animation logic (as before)
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
            }
        });
    }, {
        threshold: 0.1
    });

    const elementsToAnimate = document.querySelectorAll('.grid > div, section > h2');
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in-element');
        observer.observe(el);
    });
});


// --- NEW: Form Submission Logic ---
const registerForm = document.getElementById('registerForm');
const formMessage = document.getElementById('formMessage');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevent the default browser refresh

    // Get form data
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    formMessage.textContent = 'Registering...';
    formMessage.className = 'mt-4 text-sm text-yellow-400';

    try {
        // Send data to the backend API endpoint
        const response = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (!response.ok) {
            // If server responds with an error (e.g., user exists)
            throw new Error(data.msg || 'Something went wrong');
        }

        // Handle success
        formMessage.textContent = 'Success! You are now registered. You can now login.';
        formMessage.className = 'mt-4 text-sm text-green-400';
        registerForm.reset(); // Clear the form fields

    } catch (error) {
        // Handle failure
        formMessage.textContent = `Error: ${error.message}`;
        formMessage.className = 'mt-4 text-sm text-red-400';
    }
});