import express from 'express';
import { getMe, loginUser, updateProfile, userRegister } from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleWare.js';


const router = express.Router();

router.post('/register', userRegister);
router.post('/login', loginUser);
router.get('/me', protect, getMe);
router.put('/update-profile',protect,updateProfile);

export default router;