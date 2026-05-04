import express from 'express';
import { interviewController } from '../controllers/interviewController.js';

const router = express.Router();

// GET /api/interview/questions?role=frontend
router.get('/questions', interviewController.getQuestions);

// POST /api/interview/answer - submit answer and get AI evaluation
router.post('/answer', interviewController.submitAnswer);

export default router;
