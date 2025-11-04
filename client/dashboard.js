


// document.addEventListener('DOMContentLoaded', () => {
//     // ---ELEMENT SELECTORS---
//     const welcomeMessage = document.getElementById('welcomeMessage');
//     const logoutButton = document.getElementById('logoutButton');
//     const transactionForm = document.getElementById('transactionForm');
//     const transactionList = document.getElementById('transactionList');
//     const budgetStatus = document.getElementById('budgetStatus');
//     const budgetForm = document.getElementById('budgetForm');
//     const token = localStorage.getItem('token');

//     // ---FUNCTIONS---

//     // Function to fetch and display budget status
//     const fetchAndDisplayBudget = async () => {
//         try {
//             const response = await fetch('http://localhost:5000/api/budget', {
//                 headers: { 'Authorization': `Bearer ${token}` }
//             });
//             if (!response.ok) throw new Error('Failed to fetch budget.');

//             const data = await response.json();
            
//             const percentage = data.monthlyBudget > 0 ? ((data.totalSpending / data.monthlyBudget) * 100).toFixed(2) : 0;
            
//             budgetStatus.innerHTML = `
//                 <div class="text-lg">
//                     <span class="font-bold">$${data.totalSpending.toFixed(2)}</span> spent of 
//                     <span class="font-bold">$${data.monthlyBudget.toFixed(2)}</span>
//                 </div>
//                 <div class="w-full bg-gray-700 rounded-full h-4 mt-2">
//                     <div class="bg-emerald-500 h-4 rounded-full" style="width: ${percentage > 100 ? 100 : percentage}%"></div>
//                 </div>
//                 <p class="text-right text-sm mt-1">${percentage}% of budget used</p>
//             `;
//         } catch (error) {
//             budgetStatus.innerHTML = '<p class="text-gray-500">Set a budget to start tracking.</p>';
//         }
//     };

//     // Function to fetch and display all transactions
//     const fetchAndDisplayTransactions = async () => {
//         try {
//             const response = await fetch('http://localhost:5000/api/transactions', {
//                 headers: { 'Authorization': `Bearer ${token}` }
//             });

//             if (!response.ok) throw new Error('Failed to fetch transactions.');

//             const transactions = await response.json();
//             transactionList.innerHTML = ''; // Clear the list before rendering

//             if (transactions.length === 0) {
//                 transactionList.innerHTML = '<p class="text-gray-500">No transactions yet.</p>';
//             } else {
//                 transactions.forEach(t => {
//                     const transactionEl = document.createElement('div');
//                     transactionEl.className = 'bg-gray-800 p-4 rounded-lg flex justify-between items-center border border-gray-700';
//                     transactionEl.innerHTML = `
//                         <div>
//                             <p class="font-bold">${t.description}</p>
//                             <p class="text-sm text-gray-400">${t.category}</p>
//                         </div>
//                         <p class="text-lg font-semibold ${t.amount >= 0 ? 'text-green-400' : 'text-red-400'}">
//                             $${Number(t.amount).toFixed(2)}
//                         </p>
//                     `;
//                     transactionList.appendChild(transactionEl);
//                 });
//             }
//         } catch (error) {
//             transactionList.innerHTML = '<p class="text-red-500">Could not load transactions.</p>';
//         }
//     };

//     // Function to handle setting the budget
//     const handleSetBudget = async (e) => {
//         e.preventDefault();
//         const amount = document.getElementById('budgetAmount').value;

//         try {
//             const response = await fetch('http://localhost:5000/api/budget', {
//                 method: 'PUT',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Authorization': `Bearer ${token}`
//                 },
//                 body: JSON.stringify({ budget: amount })
//             });

//             if (!response.ok) throw new Error('Failed to set budget.');
            
//             budgetForm.reset();
//             fetchAndDisplayBudget(); // Refresh the budget display
//         } catch (error) {
//             alert(error.message);
//         }
//     };

//     // Function to handle adding a new transaction
//     const handleAddTransaction = async (e) => {
//         e.preventDefault();
        
//         const description = document.getElementById('description').value;
//         const amount = document.getElementById('amount').value;
//         const category = document.getElementById('category').value;

//         try {
//             const response = await fetch('http://localhost:5000/api/transactions', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Authorization': `Bearer ${token}`
//                 },
//                 body: JSON.stringify({ description, amount, category })
//             });

//             if (!response.ok) throw new Error('Failed to add transaction.');

//             transactionForm.reset(); // Clear the form
//             fetchAndDisplayTransactions(); // Refresh the list of transactions
//             fetchAndDisplayBudget(); // Refresh the budget display
//         } catch (error) {
//             alert(error.message); // Show a simple alert on failure
//         }
//     };

//     // ---INITIAL PAGE LOAD LOGIC---

//     // 1. Check for token
//     if (!token) {
//         window.location.href = 'login.html';
//         return;
//     }

//     // 2. Fetch initial dashboard data (welcome message)
//     fetch('http://localhost:5000/api/dashboard/data', {
//         headers: { 'Authorization': `Bearer ${token}` }
//     })
//     .then(res => res.ok ? res.json() : Promise.reject('Auth Error'))
//     .then(data => welcomeMessage.textContent = data.message)
//     .catch(() => {
//         localStorage.removeItem('token');
//         window.location.href = 'login.html';
//     });
    
//     // 3. Fetch and display initial data
//     fetchAndDisplayTransactions();
//     fetchAndDisplayBudget();

//     // ---EVENT LISTENERS---
//     logoutButton.addEventListener('click', () => {
//         localStorage.removeItem('token');
//         window.location.href = 'login.html';
//     });

//     transactionForm.addEventListener('submit', handleAddTransaction);
//     budgetForm.addEventListener('submit', handleSetBudget);
// });





// document.addEventListener('DOMContentLoaded', () => {
//     // ---ELEMENT SELECTORS---
//     const welcomeMessage = document.getElementById('welcomeMessage');
//     const logoutButton = document.getElementById('logoutButton');
//     const transactionForm = document.getElementById('transactionForm');
//     const transactionList = document.getElementById('transactionList');
//     const budgetStatus = document.getElementById('budgetStatus');
//     const budgetForm = document.getElementById('budgetForm');
//     const token = localStorage.getItem('token');

//     // ---FUNCTIONS---

//     // Function to fetch and display budget status
//     const fetchAndDisplayBudget = async () => {
//         try {
//             const response = await fetch('http://localhost:5000/api/budget', {
//                 headers: { 'Authorization': `Bearer ${token}` }
//             });
//             if (!response.ok) throw new Error('Failed to fetch budget.');

//             const data = await response.json();
            
//             const percentage = data.monthlyBudget > 0 ? ((data.totalSpending / data.monthlyBudget) * 100).toFixed(2) : 0;
            
//             budgetStatus.innerHTML = `
//                 <div class="text-lg">
//                     <span class="font-bold">$${data.totalSpending.toFixed(2)}</span> spent of 
//                     <span class="font-bold">$${data.monthlyBudget.toFixed(2)}</span>
//                 </div>
//                 <div class="w-full bg-gray-700 rounded-full h-4 mt-2">
//                     <div class="bg-emerald-500 h-4 rounded-full" style="width: ${percentage > 100 ? 100 : percentage}%"></div>
//                 </div>
//                 <p class="text-right text-sm mt-1">${percentage}% of budget used</p>
//             `;
//         } catch (error) {
//             budgetStatus.innerHTML = '<p class="text-gray-500">Set a budget to start tracking.</p>';
//         }
//     };

//     // Function to fetch and display all transactions (UPDATED SECTION)
//     const fetchAndDisplayTransactions = async () => {
//         try {
//             const response = await fetch('http://localhost:5000/api/transactions', {
//                 headers: { 'Authorization': `Bearer ${token}` }
//             });

//             if (!response.ok) throw new Error('Failed to fetch transactions.');

//             const transactions = await response.json();
//             transactionList.innerHTML = ''; // Clear the list before rendering

//             if (transactions.length === 0) {
//                 transactionList.innerHTML = '<p class="text-gray-500">No transactions yet.</p>';
//             } else {
//                 transactions.forEach(t => {
//                     const transactionEl = document.createElement('div');
//                     transactionEl.className = 'bg-gray-800 p-4 rounded-lg flex justify-between items-center border border-gray-700';
                    
//                     // Format the timestamp into a readable string
//                     const transactionDate = new Date(t.created_at).toLocaleString('en-US', {
//                         month: 'short',
//                         day: 'numeric',
//                         year: 'numeric',
//                         hour: 'numeric',
//                         minute: '2-digit',
//                         hour12: true
//                     });

//                     transactionEl.innerHTML = `
//                         <div>
//                             <p class="font-bold">${t.description}</p>
//                             <p class="text-sm text-gray-400">${t.category} - <span class="text-gray-500">${transactionDate}</span></p>
//                         </div>
//                         <p class="text-lg font-semibold ${t.amount >= 0 ? 'text-green-400' : 'text-red-400'}">
//                             $${Number(t.amount).toFixed(2)}
//                         </p>
//                     `;
//                     transactionList.appendChild(transactionEl);
//                 });
//             }
//         } catch (error) {
//             transactionList.innerHTML = '<p class="text-red-500">Could not load transactions.</p>';
//         }
//     };

//     // Function to handle setting the budget
//     const handleSetBudget = async (e) => {
//         e.preventDefault();
//         const amount = document.getElementById('budgetAmount').value;

//         try {
//             const response = await fetch('http://localhost:5000/api/budget', {
//                 method: 'PUT',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Authorization': `Bearer ${token}`
//                 },
//                 body: JSON.stringify({ budget: amount })
//             });

//             if (!response.ok) throw new Error('Failed to set budget.');
            
//             budgetForm.reset();
//             fetchAndDisplayBudget(); // Refresh the budget display
//         } catch (error) {
//             alert(error.message);
//         }
//     };

//     // Function to handle adding a new transaction


//     // const handleAddTransaction = async (e) => {
//     //     e.preventDefault();
        
//     //     const description = document.getElementById('description').value;
//     //     const amount = document.getElementById('amount').value;
//     //     const category = document.getElementById('category').value;

//     //     try {
//     //         const response = await fetch('http://localhost:5000/api/transactions', {
//     //             method: 'POST',
//     //             headers: {
//     //                 'Content-Type': 'application/json',
//     //                 'Authorization': `Bearer ${token}`
//     //             },
//     //             body: JSON.stringify({ description, amount, category })
//     //         });

//     //         if (!response.ok) throw new Error('Failed to add transaction.');

//     //         transactionForm.reset(); // Clear the form
//     //         fetchAndDisplayTransactions(); // Refresh the list of transactions
//     //         fetchAndДBudget(); // Refresh the budget display
//     //     } catch (error) {
//     //         alert(error.message); // Show a simple alert on failure
//     //     }
//     // };

//     // Function to handle adding a new transaction
// const handleAddTransaction = async (e) => {
//     e.preventDefault();
    
//     const description = document.getElementById('description').value;
//     const amount = document.getElementById('amount').value;
//     const category = document.getElementById('category').value;

//     try {
//         const response = await fetch('http://localhost:5000/api/transactions', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Authorization': `Bearer ${token}`
//             },
//             body: JSON.stringify({ description, amount, category })
//         });

//         if (!response.ok) throw new Error('Failed to add transaction.');

//         transactionForm.reset(); // Clear the form
//         fetchAndDisplayTransactions(); // Refresh the list of transactions
//         fetchAndDisplayBudget(); // CORRECTED THIS LINE
//     } catch (error) {
//         alert(error.message); // Show a simple alert on failure
//     }
// };



//     // ---INITIAL PAGE LOAD LOGIC---

//     // 1. Check for token
//     if (!token) {
//         window.location.href = 'login.html';
//         return;
//     }

//     // 2. Fetch initial dashboard data (welcome message)
//     fetch('http://localhost:5000/api/dashboard/data', {
//         headers: { 'Authorization': `Bearer ${token}` }
//     })
//     .then(res => res.ok ? res.json() : Promise.reject('Auth Error'))
//     .then(data => welcomeMessage.textContent = data.message)
//     .catch(() => {
//         localStorage.removeItem('token');
//         window.location.href = 'login.html';
//     });
    
//     // 3. Fetch and display initial data
//     fetchAndDisplayTransactions();
//     fetchAndDisplayBudget();

//     // ---EVENT LISTENERS---
//     logoutButton.addEventListener('click', () => {
//         localStorage.removeItem('token');
//         window.location.href = 'login.html';
//     });

//     transactionForm.addEventListener('submit', handleAddTransaction);
//     budgetForm.addEventListener('submit', handleSetBudget);
// });



document.addEventListener('DOMContentLoaded', () => {
    // ---ELEMENT SELECTORS---
    const welcomeMessage = document.getElementById('welcomeMessage');
    const logoutButton = document.getElementById('logoutButton');
    const transactionForm = document.getElementById('transactionForm');
    const transactionList = document.getElementById('transactionList');
    const budgetStatus = document.getElementById('budgetStatus');
    const budgetForm = document.getElementById('budgetForm');
    const token = localStorage.getItem('token');
    
    const transactionIdInput = document.getElementById('transactionId');
    const descriptionInput = document.getElementById('description');
    const amountInput = document.getElementById('amount');
    const categoryInput = document.getElementById('category');
    const submitButton = document.getElementById('submitButton');

    // (NEW) Chart.js variables
    const chartContext = document.getElementById('spendingChart').getContext('2d');
    let spendingChart; // This variable will hold our chart object

    // ---FUNCTIONS---

    // (NEW) Function to render or update the spending chart
    const renderSpendingChart = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/analytics/summary', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!response.ok) throw new Error('Failed to fetch chart data.');

            const summary = await response.json(); // Expects { labels: [], data: [] }

            // If a chart instance already exists, destroy it before drawing a new one
            if (spendingChart) {
                spendingChart.destroy();
            }

            // Create the new chart
            spendingChart = new Chart(chartContext, {
                type: 'pie', // We're making a pie chart
                data: {
                    labels: summary.labels, // e.g., ['Food', 'Transport']
                    datasets: [{
                        label: 'Spending',
                        data: summary.data, // e.g., [450, 120]
                        // You can add more colors for a better look
                        backgroundColor: [
                            '#2ecc71', '#3498db', '#9b59b6', '#e67e22',
                            '#f1c40f', '#1abc9c', '#e74c3c', '#7f8c8d'
                        ],
                        hoverOffset: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                            labels: {
                                color: '#ffffff' // Set legend text color to white
                            }
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Chart Error:', error);
            // You can add a message in the chart canvas area if it fails
        }
    };

    // Function to fetch and display budget status
    const fetchAndDisplayBudget = async () => {
        // ... (Your existing function - no changes)
        try {
            const response = await fetch('http://localhost:5000/api/budget', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!response.ok) throw new Error('Failed to fetch budget.');
            const data = await response.json();
            const percentage = data.monthlyBudget > 0 ? ((data.totalSpending / data.monthlyBudget) * 100).toFixed(2) : 0;
            budgetStatus.innerHTML = `
                <div class="text-lg"><span class="font-bold">$${data.totalSpending.toFixed(2)}</span> spent of <span class="font-bold">$${data.monthlyBudget.toFixed(2)}</span></div>
                <div class="w-full bg-gray-700 rounded-full h-4 mt-2"><div class="bg-emerald-500 h-4 rounded-full" style="width: ${percentage > 100 ? 100 : percentage}%"></div></div>
                <p class="text-right text-sm mt-1">${percentage}% of budget used</p>
            `;
        } catch (error) {
            budgetStatus.innerHTML = '<p class="text-gray-500">Set a budget to start tracking.</p>';
        }
    };

    // Function to fetch and display all transactions
    const fetchAndDisplayTransactions = async () => {
        // ... (Your existing function - no changes)
        try {
            const response = await fetch('http://localhost:5000/api/transactions', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!response.ok) throw new Error('Failed to fetch transactions.');
            const transactions = await response.json();
            transactionList.innerHTML = '';
            if (transactions.length === 0) {
                transactionList.innerHTML = '<p class="text-gray-500">No transactions yet.</p>';
            } else {
                transactions.forEach(t => {
                    const transactionEl = document.createElement('div');
                    transactionEl.className = 'bg-gray-800 p-4 rounded-lg flex justify-between items-center border border-gray-700';
                    const transactionDate = new Date(t.created_at).toLocaleString('en-US', {
                        month: 'short', day: 'numeric', year: 'numeric',
                        hour: 'numeric', minute: '2-digit', hour12: true
                    });
                    transactionEl.innerHTML = `
                        <div class="flex-grow">
                            <p class="font-bold" data-field="description">${t.description}</p>
                            <p class="text-sm text-gray-400">
                                <span data-field="category">${t.category}</span> - 
                                <span class="text-gray-500">${transactionDate}</span>
                            </p>
                        </div>
                        <div class="flex-shrink-0 flex items-center">
                            <p class="text-lg font-semibold ${t.amount >= 0 ? 'text-green-400' : 'text-red-400'} mr-4" data-field="amount">${Number(t.amount).toFixed(2)}</p>
                            <button class="edit-btn p-2 text-gray-400 hover:text-blue-400" data-id="${t.transaction_id}"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.536L16.732 3.732z"/></svg></button>
                            <button class="delete-btn p-2 text-gray-400 hover:text-red-400" data-id="${t.transaction_id}"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg></button>
                        </div>
                    `;
                    transactionList.appendChild(transactionEl);
                });
            }
        } catch (error) {
            transactionList.innerHTML = '<p class="text-red-500">Could not load transactions.</p>';
        }
    };

    // Function to handle setting the budget
    const handleSetBudget = async (e) => {
        // ... (Your existing function - no changes)
        e.preventDefault();
        const amount = document.getElementById('budgetAmount').value;
        try {
            const response = await fetch('http://localhost:5000/api/budget', {
                method: 'PUT',
                headers: {'Content-Type': 'application/json', 'Authorization': `Bearer ${token}`},
                body: JSON.stringify({ budget: amount })
            });
            if (!response.ok) throw new Error('Failed to set budget.');
            budgetForm.reset();
            fetchAndDisplayBudget();
        } catch (error) {
            alert(error.message);
        }
    };

    // (UPDATED) To also refresh the chart
    const handleTransactionSubmit = async (e) => {
        e.preventDefault();
        const description = descriptionInput.value;
        const amount = amountInput.value;
        const category = categoryInput.value;
        const id = transactionIdInput.value; 

        const isUpdating = id !== '';
        const url = isUpdating ? `http://localhost:5000/api/transactions/${id}` : 'http://localhost:5000/api/transactions';
        const method = isUpdating ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ description, amount, category })
            });
            if (!response.ok) throw new Error(isUpdating ? 'Failed to update transaction.' : 'Failed to add transaction.');

            resetForm(); 
            fetchAndDisplayTransactions(); 
            fetchAndDisplayBudget(); 
            renderSpendingChart(); // (NEW) Refresh the chart
        } catch (error) {
            alert(error.message);
        }
    };

    // (UPDATED) To also refresh the chart
    const handleDeleteTransaction = async (id) => {
        if (!confirm('Are you sure you want to delete this transaction?')) return;

        try {
            const response = await fetch(`http://localhost:5000/api/transactions/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!response.ok) throw new Error('Failed to delete transaction.');

            fetchAndDisplayTransactions();
            fetchAndDisplayBudget();
            renderSpendingChart(); // (NEW) Refresh the chart
        } catch (error) {
            alert(error.message);
        }
    };

    // --- (No changes to helper functions below) ---
    const handleListClick = (e) => {
        const deleteButton = e.target.closest('.delete-btn');
        const editButton = e.target.closest('.edit-btn');
        if (deleteButton) handleDeleteTransaction(deleteButton.dataset.id);
        if (editButton) handleEditTransaction(editButton.closest('.bg-gray-800'), editButton.dataset.id);
    };

    const handleEditTransaction = (itemElement, id) => {
        transactionIdInput.value = id;
        descriptionInput.value = itemElement.querySelector('[data-field="description"]').textContent;
        amountInput.value = itemElement.querySelector('[data-field="amount"]').textContent;
        categoryInput.value = itemElement.querySelector('[data-field="category"]').textContent;
        submitButton.textContent = 'Update Transaction';
        submitButton.classList.remove('bg-emerald-500', 'hover:bg-emerald-600');
        submitButton.classList.add('bg-blue-500', 'hover:bg-blue-600');
        transactionForm.scrollIntoView({ behavior: 'smooth' });
    };

    const resetForm = () => {
        transactionForm.reset();
        transactionIdInput.value = '';
        submitButton.textContent = 'Add';
        submitButton.classList.remove('bg-blue-500', 'hover:bg-blue-600');
        submitButton.classList.add('bg-emerald-500', 'hover:bg-emerald-600');
    };

    // ---INITIAL PAGE LOAD LOGIC---
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    fetch('http://localhost:5000/api/dashboard/data', {
        headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.ok ? res.json() : Promise.reject('Auth Error'))
    .then(data => welcomeMessage.textContent = data.message)
    .catch(() => {
        localStorage.removeItem('token');
        window.location.href = 'login.html';
    });
    
    // (NEW) All three functions now run on page load
    fetchAndDisplayTransactions();
    fetchAndDisplayBudget();
    renderSpendingChart();

    // ---EVENT LISTENERS---
    logoutButton.addEventListener('click', () => {
        localStorage.removeItem('token');
        window.location.href = 'login.html';
    });
    transactionForm.addEventListener('submit', handleTransactionSubmit);
    budgetForm.addEventListener('submit', handleSetBudget);
    transactionList.addEventListener('click', handleListClick);
});