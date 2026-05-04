import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useInterview } from '../hooks/useInterview.js';
import QuestionCard from '../components/interview/QuestionCard.jsx';
import AnswerBox from '../components/interview/AnswerBox.jsx';
import FeedbackBox from '../components/interview/FeedbackBox.jsx';
import Loader from '../components/common/Loader.jsx';
import { ROUTES } from '../utils/constants.js';

/**
 * Interview Page - Main interview interface
 */
const Interview = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const role = searchParams.get('role');
  const countParam = searchParams.get('count');
  const questionCount = Number.isFinite(parseInt(countParam || '5', 10))
    ? parseInt(countParam, 10)
    : 5;
  const [interviewCompleted, setInterviewCompleted] = useState(false);
  const [lastEvaluation, setLastEvaluation] = useState(null);

  const {
    currentQuestion,
    currentAnswer,
    feedback,
    loading,
    error,
    submitAnswer,
    currentQuestionIndex,
    hasNext,
    hasPrevious,
    nextQuestion,
    previousQuestion,
    totalQuestions,
  } = useInterview(role, questionCount);

  // Redirect to home if no role selected
  useEffect(() => {
    if (!role) {
      navigate(ROUTES.HOME);
    }
  }, [role, navigate]);

  const handleAnswerSubmit = async (userAnswer) => {
    if (interviewCompleted) return;

    try {
      const evaluation = await submitAnswer(userAnswer);

      // Store last evaluation (for previous question)
      setLastEvaluation({
        question: currentQuestion.question,
        userAnswer: evaluation.userAnswer,
        feedback: evaluation.feedback,
        score: evaluation.score,
        correctAnswer: evaluation.correctAnswer,
      });

      // After submitting, either go to next question or finish interview
      if (hasNext) {
        nextQuestion();
      } else {
        setInterviewCompleted(true);
      }
    } catch (err) {
      console.error('Error submitting answer:', err);
    }
  };

  if (!role) {
    return null;
  }

  if (loading && !currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="lg" />
      </div>
    );
  }

  if (error && !currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="card max-w-md w-full">
          <div className="text-red-600 mb-4">
            <svg
              className="w-12 h-12 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => navigate(ROUTES.HOME)}
            className="btn-secondary w-full"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
          <button
            onClick={() => navigate(ROUTES.HOME)}
            className="btn-secondary"
          >
            ← Back to Home
          </button>
          <div className="text-sm text-gray-600">
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </div>
        </div>

        {/* Question Card */}
        <QuestionCard
          question={currentQuestion.question}
          role={currentQuestion.role}
        />

        {/* Answer Box */}
        {!interviewCompleted && (
          <AnswerBox
            onSubmit={handleAnswerSubmit}
            isLoading={loading}
            isLastQuestion={!hasNext}
            disabled={interviewCompleted}
          />
        )}

        {/* Feedback Box: shows last answered question's evaluation */}
        {lastEvaluation && (
          <div className="mt-8">
            {interviewCompleted && (
              <p className="mb-3 text-sm font-medium text-green-700">
                You have completed all questions for this interview. Here is the review of your
                last answer:
              </p>
            )}
            <FeedbackBox
              question={lastEvaluation.question}
              userAnswer={lastEvaluation.userAnswer}
              feedback={lastEvaluation.feedback}
              score={lastEvaluation.score}
              correctAnswer={lastEvaluation.correctAnswer}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Interview;
