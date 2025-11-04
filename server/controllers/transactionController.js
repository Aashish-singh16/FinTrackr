import pool from '../config/db.js';

// @desc    Add a new transaction
// @route   POST /api/transactions
// @access  Private
export const addTransaction = async (req, res) => {
    const { description, amount, category } = req.body;
    const userId = req.user.user.id; // Get user ID from middleware

    if (!description || !amount || !category) {
        return res.status(400).json({ msg: 'Please enter all fields' });
    }

    try {
        // The 'created_at' column is now handled automatically by the database's DEFAULT value.
        const newTransaction = await pool.query(
            'INSERT INTO transactions (user_id, description, amount, category) VALUES ($1, $2, $3, $4) RETURNING *',
            [userId, description, amount, category]
        );

        res.status(201).json(newTransaction.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get all transactions for a user
// @route   GET /api/transactions
// @access  Private
export const getTransactions = async (req, res) => {
    const userId = req.user.user.id;

    try {
        // Updated to sort by the new 'created_at' column
        const transactions = await pool.query(
            'SELECT * FROM transactions WHERE user_id = $1 ORDER BY created_at DESC',
            [userId]
        );

        res.json(transactions.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Update a transaction
// @route   PUT /api/transactions/:id
// @access  Private
export const updateTransaction = async (req, res) => {
    const { id } = req.params;
    const { description, amount, category } = req.body;
    const userId = req.user.user.id;

    try {
        const updatedTransaction = await pool.query(
            `UPDATE transactions 
             SET description = $1, amount = $2, category = $3 
             WHERE transaction_id = $4 AND user_id = $5 
             RETURNING *`,
            [description, amount, category, id, userId]
        );

        if (updatedTransaction.rows.length === 0) {
            return res.status(404).json({ msg: 'Transaction not found or user not authorized.' });
        }

        res.json(updatedTransaction.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Delete a transaction
// @route   DELETE /api/transactions/:id
// @access  Private
export const deleteTransaction = async (req, res) => {
    const { id } = req.params;
    const userId = req.user.user.id;

    try {
        const deleteResult = await pool.query(
            'DELETE FROM transactions WHERE transaction_id = $1 AND user_id = $2 RETURNING *',
            [id, userId]
        );

        if (deleteResult.rows.length === 0) {
            return res.status(404).json({ msg: 'Transaction not found or user not authorized.' });
        }

        res.json({ msg: 'Transaction removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
