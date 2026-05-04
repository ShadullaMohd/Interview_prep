import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROLES, ROUTES } from '../utils/constants.js';

/**
 * Home Page - Role selection
 */
const Home = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const [questionCount, setQuestionCount] = useState(5);
  const navigate = useNavigate();

  const handleStartInterview = () => {
    if (selectedRole) {
      const count = Math.min(Math.max(parseInt(questionCount || 5, 10), 1), 15);
      navigate(`${ROUTES.INTERVIEW}?role=${selectedRole}&count=${count}`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Interview Prep App
          </h1>
          <p className="text-xl text-gray-600">
            Practice your interview skills with real questions
          </p>
        </div>

        <div className="card">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Select Interview Role
          </h2>

          <div className="space-y-3 mb-8">
            {ROLES.map((role) => (
              <label
                key={role.value}
                className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedRole === role.value
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-primary-300'
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={role.value}
                  checked={selectedRole === role.value}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-5 h-5 text-primary-600 focus:ring-primary-500"
                />
                <span className="ml-3 text-lg font-medium text-gray-700">
                  {role.label}
                </span>
              </label>
            ))}
          </div>

          <div className="mb-8">
            <label
              htmlFor="question-count"
              className="block text-lg font-semibold text-gray-800 mb-2"
            >
              Number of Questions
            </label>
            <input
              id="question-count"
              type="number"
              min={1}
              max={15}
              value={questionCount}
              onChange={(e) => setQuestionCount(e.target.value)}
              className="input-field max-w-xs"
            />
            <p className="mt-1 text-sm text-gray-500">
              Choose between 1 and 15 AI-generated questions.
            </p>
          </div>

          <button
            onClick={handleStartInterview}
            disabled={!selectedRole}
            className="btn-primary w-full text-lg py-3"
          >
            Start Interview
          </button>
        </div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Choose a role to begin practicing interview questions</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
