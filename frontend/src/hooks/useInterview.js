import { useState, useEffect } from 'react';
import apiClient from '../api/apiClient.js';

/**
 * Custom hook for interview logic
 */
export const useInterview = (role, count = 5) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load questions when role or count changes
  useEffect(() => {
    if (role) {
      loadQuestions();
    }
  }, [role, count]);

  const loadQuestions = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get(
        `/interview/questions?role=${encodeURIComponent(role)}&count=${encodeURIComponent(
          count || 5,
        )}`,
      );
      setQuestions(response.data || []);
      setCurrentQuestionIndex(0);
      setCurrentAnswer(null);
      setFeedback(null);
    } catch (err) {
      setError(err.message || 'Failed to load questions');
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async (userAnswer) => {
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) {
      throw new Error('No question available');
    }

    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.post('/interview/answer', {
        role,
        question: currentQuestion.question,
        userAnswer,
        modelAnswer: currentQuestion.modelAnswer,
      });
      setCurrentAnswer(response.data);
      setFeedback(null);
      return response.data;
    } catch (err) {
      setError(err.message || 'Failed to submit answer');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentAnswer(null);
      setFeedback(null);
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setCurrentAnswer(null);
      setFeedback(null);
    }
  };

  const currentQuestion = questions[currentQuestionIndex] || null;

  return {
    questions,
    currentQuestion,
    currentQuestionIndex,
    currentAnswer,
    feedback,
    loading,
    error,
    submitAnswer,
    nextQuestion,
    previousQuestion,
    hasNext: currentQuestionIndex < questions.length - 1,
    hasPrevious: currentQuestionIndex > 0,
    totalQuestions: questions.length,
  };
};
