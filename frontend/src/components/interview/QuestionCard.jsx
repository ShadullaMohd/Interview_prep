/**
 * QuestionCard Component - Displays interview question
 */
const QuestionCard = ({ question, role }) => {
  return (
    <div className="card mb-6">
      <div className="mb-4">
        <span className="inline-block bg-primary-100 text-primary-800 text-xs font-semibold px-3 py-1 rounded-full uppercase">
          {role}
        </span>
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Question</h2>
      <p className="text-gray-700 text-lg leading-relaxed">{question}</p>
    </div>
  );
};

export default QuestionCard;
