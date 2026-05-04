import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Interview from './pages/Interview.jsx';
import { ROUTES } from './utils/constants.js';

/**
 * Main App Component
 */
function App() {
  return (
    <Router>
      <Routes>
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.INTERVIEW} element={<Interview />} />
      </Routes>
    </Router>
  );
}

export default App;
