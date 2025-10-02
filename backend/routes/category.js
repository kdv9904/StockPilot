import express from 'express'
import { addCategory, deleteCategory, getCategory, updateCategory } from '../controllers/categoryController.js';


const router = express.Router();

router.post('/add',addCategory);
router.get('/',getCategory);
router.put('/:id',updateCategory);
router.delete('/:id', deleteCategory);

export default router;