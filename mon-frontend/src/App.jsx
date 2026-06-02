import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { QuizEngine } from './pages/QuizEngine';
import { Results } from './pages/Results';
import { ProtectedRoute } from './components/ProtectedRoute';
import { UserProvider } from './context/UserContext';
import { Leaderboard } from './pages/Leaderboard';

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/quiz"
            element={
              <ProtectedRoute>
                <QuizEngine />
              </ProtectedRoute>
            }
          />
          <Route
            path="/resultats"
            element={
              <ProtectedRoute>
                <Results />
              </ProtectedRoute>
            }
          />
          <Route path="/leaderboard" 
          element={<Leaderboard />} 
          />

        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;