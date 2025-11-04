

// //the first and original one:
// import pool from '../config/db.js';

// // @desc    Set or update a user's monthly budget
// // @route   PUT /api/budget
// // @access  Private
// export const setBudget = async (req, res) => {
//     const { budget } = req.body;
//     const userId = req.user.user.id; // From authMiddleware

//     if (budget === undefined || isNaN(parseFloat(budget)) || budget < 0) {
//         return res.status(400).json({ msg: 'Please provide a valid, non-negative budget amount.' });
//     }

//     try {
//         const updatedUser = await pool.query(
//             'UPDATE users SET monthly_budget = $1 WHERE user_id = $2 RETURNING user_id, email, monthly_budget',
//             [budget, userId]
//         );

//         if (updatedUser.rows.length === 0) {
//             return res.status(404).json({ msg: 'User not found.' });
//         }

//         res.json(updatedUser.rows[0]);
//     } catch (err) {
//         console.error(err.message);
//         res.status(500).send('Server Error');
//     }
// };

// // @desc    Get a user's budget and current spending
// // @route   GET /api/budget
// // @access  Private
// export const getBudgetStatus = async (req, res) => {
//     const userId = req.user.user.id;
    
//     try {
//         // Get the user's budget
//         const userResult = await pool.query('SELECT monthly_budget, email FROM users WHERE user_id = $1', [userId]);

//         if (userResult.rows.length === 0) {
//             return res.status(404).json({ msg: 'User not found.' });
//         }

//         const { monthly_budget, email } = userResult.rows[0];

//         // Calculate total spending for the current month
//         const spendingResult = await pool.query(
//             `SELECT SUM(amount) as total_spending FROM transactions 
//              WHERE user_id = $1 AND date_trunc('month', transaction_date) = date_trunc('month', current_date)`,
//             [userId]
//         );

//         const totalSpending = parseFloat(spendingResult.rows[0].total_spending) || 0;

//         res.json({
//             email,
//             monthlyBudget: parseFloat(monthly_budget),
//             totalSpending,
//             remaining: parseFloat(monthly_budget) - totalSpending
//         });
//     } catch (err) {
//         console.error(err.message);
//         res.status(500).send('Server Error');
//     }
// };

import pool from '../config/db.js';

// @desc    Set or update a user's monthly budget
// @route   PUT /api/budget
// @access  Private
export const setBudget = async (req, res) => {
    const { budget } = req.body;
    const userId = req.user.user.id; // From authMiddleware

    if (budget === undefined || isNaN(parseFloat(budget)) || budget < 0) {
        return res.status(400).json({ msg: 'Please provide a valid, non-negative budget amount.' });
    }

    try {
        const updatedUser = await pool.query(
            'UPDATE users SET monthly_budget = $1 WHERE user_id = $2 RETURNING user_id, email, monthly_budget',
            [budget, userId]
        );

        if (updatedUser.rows.length === 0) {
            return res.status(404).json({ msg: 'User not found.' });
        }

        res.json(updatedUser.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get a user's budget and current spending
// @route   GET /api/budget
// @access  Private
export const getBudgetStatus = async (req, res) => {
    const userId = req.user.user.id;
    
    try {
        // Get the user's budget
        const userResult = await pool.query('SELECT monthly_budget, email FROM users WHERE user_id = $1', [userId]);

        if (userResult.rows.length === 0) {
            return res.status(404).json({ msg: 'User not found.' });
        }

        const { monthly_budget, email } = userResult.rows[0];

        // CORRECTED THIS QUERY
        const spendingResult = await pool.query(
            `SELECT SUM(amount) as total_spending FROM transactions 
             WHERE user_id = $1 AND date_trunc('month', created_at) = date_trunc('month', current_date)`,
            [userId]
        );

        const totalSpending = parseFloat(spendingResult.rows[0].total_spending) || 0;

        res.json({
            email,
            monthlyBudget: parseFloat(monthly_budget),
            totalSpending,
            remaining: parseFloat(monthly_budget) - totalSpending
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};