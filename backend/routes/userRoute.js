import express from 'express'
import { changePassword, forgotPassword, getUser, loginStatus, loginUser, logout, registerUser, resetPassword, updateUser, verifyEmail, deleteUser, getAllUsers } from '../controllers/userController.js';
import protect from '../middleware/authMiddleware.js';
import protectOptional from '../middleware/protectOptional.js';

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/logout",logout);
router.get("/getUser",protect, getUser);
router.get("/loggedin",loginStatus);
router.get('/verify-email/:token', verifyEmail);
router.patch("/updateuser",protect, updateUser);
router.patch("/changepassword", protect, changePassword);
router.post("/forgotPassword", forgotPassword);
router.put("/resetPassword/:resetToken", resetPassword);
router.delete('/delete/:id', deleteUser);
router.get("/", getAllUsers);
router.post("/admin/register", protect, registerUser);

export default router;