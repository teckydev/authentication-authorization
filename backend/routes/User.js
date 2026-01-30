import express from 'express';
import { registerUser } from '../controller/user.js';

const router = express.Router();
//middleware
router.post("/register",registerUser)

export default router;
