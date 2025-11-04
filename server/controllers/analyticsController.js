import pool from '../config/db.js';

// @desc    Get spending summary by category for the current month
// @route   GET /api/analytics/summary
// @access  Private
export const getSpendingSummary = async (req, res) => {
    const userId = req.user.user.id;

    try {
        // This SQL query does a few things:
        // 1. Selects the 'category'
        // 2. Sums the 'amount' for each category and names it 'total'
        // 3. Filters for the specific 'user_id'
        // 4. Filters transactions to only include those from the 'current_month'
        // 5. Groups the results by category
        const summaryResult = await pool.query(
            `SELECT category, SUM(amount) as total 
             FROM transactions 
             WHERE user_id = $1 AND date_trunc('month', created_at) = date_trunc('month', current_date)
             GROUP BY category`,
            [userId]
        );

        // The query returns data in a format like:
        // [ { category: 'Food', total: '450.00' }, { category: 'Transport', total: '120.00' } ]
        
        // We'll reformat it for Chart.js (this is a good practice)
        const summary = {
            labels: [], // e.g., ['Food', 'Transport']
            data: [],   // e.g., [450, 120]
        };

        for (const row of summaryResult.rows) {
            summary.labels.push(row.category);
            summary.data.push(parseFloat(row.total));
        }

        res.json(summary);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};