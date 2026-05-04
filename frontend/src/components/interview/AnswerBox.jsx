import { useState } from 'react';

/**
 * AnswerBox Component - Textarea for user to input their answer
 * Single button that handles both submit & next behaviour.
 */
const AnswerBox = ({ onSubmit, isLoading, isLastQuestion, disabled }) => {
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!disabled && answer.trim()) {
      onSubmit(answer);
      setAnswer('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card mb-6">
      <label htmlFor="answer" className="block text-lg font-semibold text-gray-800 mb-3">
        Your Answer
      </label>
      <textarea
        id="answer"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Type your answer here..."
        className="input-field min-h-[200px] resize-y"
        disabled={isLoading || disabled}
      />
      <button
        type="submit"
        disabled={!answer.trim() || isLoading || disabled}
        className="btn-primary mt-4 w-full sm:w-auto"
      >
        {isLoading
          ? 'Submitting...'
          : disabled
          ? 'Completed'
          : isLastQuestion
          ? 'Submit & Finish'
          : 'Submit & Next'}
      </button>
    </form>
  );
};

export default AnswerBox;
