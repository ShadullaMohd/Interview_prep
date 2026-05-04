import { generateQuestions, evaluateAnswer } from '../config/aiClient.js';

/**
 * Interview Service - Business logic layer
 */
export const interviewService = {
  /**
   * Get AI-generated questions for a specific role
   * @param {string} role - Interview role
   * @param {number} count - Number of questions to generate
   * @returns {Promise<Array>} Array of questions
   */
  async getQuestionsByRole(role, count = 5) {
    if (!role) {
      throw new Error('Role parameter is required');
    }

    const questions = await generateQuestions(role, count);

    if (!questions.length) {
      throw new Error(`No questions generated for role: ${role}`);
    }

    return questions;
  },

  /**
   * Submit an answer for a question and get AI evaluation.
   * @param {Object} params
   * @param {string} params.role - Interview role
   * @param {string} params.question - Question text
   * @param {string} params.userAnswer - User's answer
   * @param {string} [params.modelAnswer] - Optional reference answer
   * @returns {Promise<Object>} Evaluation result
   */
  async submitAnswer({ role, question, userAnswer, modelAnswer }) {
    if (!role || !question || !userAnswer) {
      throw new Error('Role, question, and user answer are required');
    }

    const evaluation = await evaluateAnswer({
      role,
      question,
      userAnswer,
      modelAnswer,
    });

    return {
      role,
      question,
      userAnswer,
      ...evaluation,
    };
  },
};
