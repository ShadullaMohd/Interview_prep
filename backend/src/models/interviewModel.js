import pool from '../config/db.js';

/**
 * Interview Model - Database operations for interviews
 */
export const interviewModel = {
  /**
   * Get questions by role
   * @param {string} role - Interview role (frontend, backend, react)
   * @returns {Promise<Array>} Array of interview questions
   */
  async getQuestionsByRole(role) {
    const query = 'SELECT * FROM interviews WHERE LOWER(role) = LOWER($1) ORDER BY created_at DESC';
    const result = await pool.query(query, [role]);
    return result.rows;
  },

  /**
   * Get a single question by ID
   * @param {number} id - Question ID
   * @returns {Promise<Object>} Interview question object
   */
  async getQuestionById(id) {
    const query = 'SELECT * FROM interviews WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  },

  /**
   * Save user answer
   * @param {number} interviewId - Interview question ID
   * @param {string} userAnswer - User's answer text
   * @returns {Promise<Object>} Created answer object
   */
  async saveAnswer(interviewId, userAnswer) {
    const query = `
      INSERT INTO answers (interview_id, user_answer, created_at)
      VALUES ($1, $2, NOW())
      RETURNING *
    `;
    const result = await pool.query(query, [interviewId, userAnswer]);
    return result.rows[0];
  },

  /**
   * Save feedback for an answer
   * @param {number} answerId - Answer ID
   * @param {string} feedback - Feedback text
   * @param {number} score - Score (0-100)
   * @returns {Promise<Object>} Updated answer object
   */
  async saveFeedback(answerId, feedback, score) {
    const query = `
      UPDATE answers
      SET feedback = $1, score = $2
      WHERE id = $3
      RETURNING *
    `;
    const result = await pool.query(query, [feedback, score, answerId]);
    return result.rows[0];
  },

  /**
   * Get answer by ID
   * @param {number} id - Answer ID
   * @returns {Promise<Object>} Answer object with interview details
   */
  async getAnswerById(id) {
    const query = `
      SELECT 
        a.*,
        i.role,
        i.question
      FROM answers a
      JOIN interviews i ON a.interview_id = i.id
      WHERE a.id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  },
};
