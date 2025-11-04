


// import express from 'express';
// import dotenv from 'dotenv';
// import cors from 'cors';

// // Import routes
// import authRoutes from './routes/authRoutes.js';
// import dashboardRoutes from './routes/dashboardRoutes.js';
// import transactionRoutes from './routes/transactionRoutes.js'; // 1. Added transaction routes import

// import budgetRoutes from './routes/budgetRoutes.js'; // 1. Import new routes
// import './jobs/budgetChecker.js';

// // Load environment variables
// dotenv.config();

// // Initialize express app
// const app = express();

// // Middleware
// app.use(cors()); // Allows requests from your frontend client
// app.use(express.json()); // Allows us to accept JSON data in the request body

// // Define API Routes
// app.use('/api/auth', authRoutes); // Cleaned up duplicate lines
// app.use('/api/dashboard', dashboardRoutes);
// app.use('/api/transactions', transactionRoutes); // 2. Added the new transaction route
// app.use('/api/budget', budgetRoutes); 

// // Define a simple welcome route
// app.get('/', (req, res) => {
//     res.send('Welcome to the FinIntel API!');
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => console.log(`🚀 Server running on port http://localhost:${PORT}`));


import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

// Import routes
import authRoutes from './routes/authRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import budgetRoutes from './routes/budgetRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js'; // ✅ Added analytics route
import './jobs/budgetChecker.js';

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Middleware
app.use(cors()); // Enables cross-origin requests
app.use(express.json()); // Parses incoming JSON requests

// Define API Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/budget', budgetRoutes);
app.use('/api/analytics', analyticsRoutes); // ✅ Include analytics route

// Simple Welcome Route
app.get('/', (req, res) => {
    res.send('Welcome to the FinIntel API!');
});

// Server setup
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
