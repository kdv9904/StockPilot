import express from 'express'
import { addSupplier, deleteSupplier, getSupplier, updateSupplier } from '../controllers/supplierController.js';


const router = express.Router();

router.post('/add',addSupplier);
router.get('/',getSupplier);
router.put('/:id',updateSupplier);
router.delete('/:id', deleteSupplier);

export default router;