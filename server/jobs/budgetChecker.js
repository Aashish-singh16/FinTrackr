// import cron from 'node-cron';
// import nodemailer from 'nodemailer';
// import pool from '../config/db.js';
// import dotenv from 'dotenv';

// dotenv.config();

// // Setup Nodemailer transporter
// const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS
//     }
// });

// const checkBudgets = async () => {
//     console.log('Running budget check cron job...');
//     try {
//         // 1. Get all users with a budget greater than 0
//         const usersResult = await pool.query('SELECT user_id, email, monthly_budget FROM users WHERE monthly_budget > 0');
//         const users = usersResult.rows;

//         // 2. For each user, calculate their current month's spending
//         for (const user of users) {
//             const spendingResult = await pool.query(
//                 `SELECT SUM(amount) as total_spending FROM transactions 
//                  WHERE user_id = $1 AND date_trunc('month', transaction_date) = date_trunc('month', current_date)`,
//                 [user.user_id]
//             );

//             const totalSpending = parseFloat(spendingResult.rows[0].total_spending) || 0;
//             const budget = parseFloat(user.monthly_budget);
//             const spendingPercentage = (totalSpending / budget) * 100;

//             // 3. If spending is over 80%, send an email (add a check to prevent spamming)
//             if (spendingPercentage >= 80) {
//                 console.log(`User ${user.email} is at ${spendingPercentage.toFixed(2)}% of their budget.`);
                
//                 const mailOptions = {
//                     from: process.env.EMAIL_USER,
//                     to: user.email,
//                     subject: 'FinIntel Budget Alert!',
//                     html: `
//                         <h1>Budget Alert</h1>
//                         <p>Hi there,</p>
//                         <p>This is a friendly alert that you have spent <strong>$${totalSpending.toFixed(2)}</strong>, which is over <strong>${spendingPercentage.toFixed(2)}%</strong> of your monthly budget of $${budget.toFixed(2)}.</p>
//                         <p>Happy budgeting!</p>
//                         <p>The FinIntel Team</p>
//                     `
//                 };

//                 // Here you should add logic to ensure you only email the user once per day/week
//                 // For now, we'll just send it.
//                 transporter.sendMail(mailOptions, (error, info) => {
//                     if (error) {
//                         return console.log('Error sending email:', error);
//                     }
//                     console.log('Email sent: ' + info.response);
//                 });
//             }
//         }
//     } catch (err) {
//         console.error('Error in cron job:', err.message);
//     }
// };

// // Schedule the job to run once every day at 9:00 AM
// cron.schedule('0 9 * * *', checkBudgets);

// console.log('Budget checker cron job scheduled to run daily at 9 AM.');

import cron from 'node-cron';
import nodemailer from 'nodemailer';
import pool from '../config/db.js';
import dotenv from 'dotenv';

dotenv.config();

// Setup Nodemailer transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const checkBudgets = async () => {
    console.log('Running budget check cron job...');
    try {
        // 1. Get all users with a budget greater than 0
        const usersResult = await pool.query('SELECT user_id, email, monthly_budget FROM users WHERE monthly_budget > 0');
        const users = usersResult.rows;

        // 2. For each user, calculate their current month's spending
        for (const user of users) {
            // THIS QUERY HAS BEEN CORRECTED
            const spendingResult = await pool.query(
                `SELECT SUM(amount) as total_spending FROM transactions 
                 WHERE user_id = $1 AND date_trunc('month', created_at) = date_trunc('month', current_date)`,
                [user.user_id]
            );

            const totalSpending = parseFloat(spendingResult.rows[0].total_spending) || 0;
            const budget = parseFloat(user.monthly_budget);
            const spendingPercentage = (totalSpending / budget) * 100;

            // 3. If spending is over 80%, send an email
            if (spendingPercentage >= 80) {
                console.log(`User ${user.email} is at ${spendingPercentage.toFixed(2)}% of their budget.`);
                
                const mailOptions = {
                    from: process.env.EMAIL_USER,
                    to: user.email,
                    subject: 'FinIntel Budget Alert!',
                    html: `
                        <h1>Budget Alert</h1>
                        <p>Hi there,</p>
                        <p>This is a friendly alert that you have spent <strong>$${totalSpending.toFixed(2)}</strong>, which is over <strong>${spendingPercentage.toFixed(2)}%</strong> of your monthly budget of $${budget.toFixed(2)}.</p>
                        <p>Happy budgeting!</p>
                        <p>The FinIntel Team</p>
                    `
                };

                transporter.sendMail(mailOptions, (error, info) => {
                    if (error) {
                        return console.log('Error sending email:', error);
                    }
                    console.log('Email sent: ' + info.response);
                });
            }
        }
    } catch (err) {
        console.error('Error in cron job:', err.message);
    }
};

// Schedule the job to run once every day at 9:00 AM
cron.schedule('0 9 * * *', checkBudgets);

console.log('Budget checker cron job scheduled to run daily at 9 AM.');