// import express from 'express';
// import { addTransaction, getTransactions } from '../controllers/transactionController.js';
// import authMiddleware from '../middleware/authMiddleware.js';

// const router = express.Router();

// // Apply the auth middleware to both routes
// router.post('/', authMiddleware, addTransaction);
// router.get('/', authMiddleware, getTransactions);

// export default router;

import express from 'express';
import { 
    addTransaction, 
    getTransactions, 
    updateTransaction, 
    deleteTransaction 
} from '../controllers/transactionController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// Routes for fetching and adding transactions
router.route('/')
    .get(getTransactions)
    .post(addTransaction);

// Routes for updating and deleting specific transactions
router.route('/:id')
    .put(updateTransaction)
    .delete(deleteTransaction);

export default router;
