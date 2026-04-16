import express from 'express';
import { protect } from '../middlewares/authMiddleWare.js';
import { createInvoice, deleteInvoices, getInvoices, getInvoicesById, updateInvoices } from '../controllers/invoiceController.js';


const router = express.Router();

router.post('/create', protect, createInvoice);
router.get('/', protect, getInvoices);
router.get('/:id', protect, getInvoicesById);
router.put('/:id', protect, updateInvoices);
router.delete('/:id', protect, deleteInvoices);


export default router;