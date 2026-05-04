import { interviewService } from '../services/interviewService.js';

/**
 * Interview Controller - Request/Response handling
 */
export const interviewController = {
  /**
   * Get questions by role
   * GET /api/interview/questions?role=frontend&count=5
   */
  async getQuestions(req, res, next) {
    try {
      const { role, count } = req.query;

      if (!role) {
        return res.status(400).json({
          success: false,
          error: { message: 'Role query parameter is required' },
        });
      }

      const questions = await interviewService.getQuestionsByRole(role, count);

      res.status(200).json({
        success: true,
        data: questions,
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * Submit an answer and get AI evaluation
   * POST /api/interview/answer
   * Body: { role, question, userAnswer, modelAnswer? }
   */
  async submitAnswer(req, res, next) {
    try {
      const { role, question, userAnswer, modelAnswer } = req.body;

      if (!role || !question || !userAnswer) {
        return res.status(400).json({
          success: false,
          error: { message: 'Role, question and user answer are required' },
        });
      }

      const evaluation = await interviewService.submitAnswer({
        role,
        question,
        userAnswer,
        modelAnswer,
      });

      res.status(201).json({
        success: true,
        data: evaluation,
      });
    } catch (error) {
      next(error);
    }
  },
};
