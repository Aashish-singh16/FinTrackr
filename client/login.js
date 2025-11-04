// const loginForm = document.getElementById('loginForm');
// const formMessage = document.getElementById('formMessage');

// loginForm.addEventListener('submit', async (e) => {
//     e.preventDefault();

//     const email = document.getElementById('email').value;
//     const password = document.getElementById('password').value;

//     formMessage.textContent = 'Logging in...';
//     formMessage.className = 'mt-4 text-center text-sm text-yellow-400';

//     try {
//         const response = await fetch('http://localhost:5000/api/auth/login', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ email, password }),
//             localStorage.setItem('token', data.token); // Save the token in the browser's "wallet"
//             window.location.href = 'dashboard.html';   // Redirect to the new dashboard page

//         });

//         const data = await response.json();

//         if (!response.ok) {
//             throw new Error(data.msg || 'Login failed.');
//         }

//         // --- SUCCESS! ---
//         formMessage.textContent = 'Login successful! Redirecting...';
//         formMessage.className = 'mt-4 text-center text-sm text-green-400';

//         // A token is sent back on successful login.
//         // For now, we'll just log it. Later, you'll save it.
//         console.log('Received Token:', data.token);

//         // In a real app, you would save the token and redirect to the dashboard:
//         // localStorage.setItem('token', data.token);
//         // window.location.href = '/dashboard.html'; // A page you will create later

//     } catch (error) {
//         formMessage.textContent = `Error: ${error.message}`;
//         formMessage.className = 'mt-4 text-center text-sm text-red-400';
//     }
// });

const loginForm = document.getElementById('loginForm');
const formMessage = document.getElementById('formMessage');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    formMessage.textContent = 'Logging in...';
    formMessage.className = 'mt-4 text-center text-sm text-yellow-400';

    try {
        const response = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.msg || 'Login failed.');
        }

        // --- SUCCESS! ---
        formMessage.textContent = 'Login successful! Redirecting...';
        formMessage.className = 'mt-4 text-center text-sm text-green-400';
        
        // Save the token to the browser's local storage
        localStorage.setItem('token', data.token);
        
        // Redirect the user to the dashboard page
        window.location.href = 'dashboard.html';

    } catch (error) {
        formMessage.textContent = `Error: ${error.message}`;
        formMessage.className = 'mt-4 text-center text-sm text-red-400';
    }
});