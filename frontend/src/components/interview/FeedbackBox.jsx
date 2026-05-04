/**
 * FeedbackBox Component - Displays feedback, score, your answer, and correct answer
 */
const FeedbackBox = ({ question, userAnswer, feedback, score, correctAnswer }) => {
  if (!feedback) return null;

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Last Answer Review</h3>

      {question && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-600 mb-1">Question</h4>
          <p className="text-gray-800">{question}</p>
        </div>
      )}

      {score !== null && score !== undefined && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-medium text-gray-600">Score:</span>
            <span
              className={`px-3 py-1 rounded-full font-bold text-lg ${getScoreColor(score)}`}
            >
              {score}/10
            </span>
          </div>
        </div>
      )}

      {userAnswer && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-600 mb-1">Your Answer</h4>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {userAnswer}
            </p>
          </div>
        </div>
      )}

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-600 mb-1">Feedback</h4>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{feedback}</p>
        </div>
      </div>

      {correctAnswer && (
        <div className="mt-4">
          <h4 className="text-md font-semibold text-gray-800 mb-2">Suggested Answer</h4>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {correctAnswer}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeedbackBox;
