import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export const Home = () => {
  const [inputPseudo, setInputPseudo] = useState('');
  const { setPseudo, bestScore } = useUser();
  const navigate = useNavigate();

  const handleStart = (e) => {
    e.preventDefault();
    if (inputPseudo.trim()) {
      setPseudo(inputPseudo.trim());
      navigate('/quiz');
    }
  };

  return (
    <div className="home-container">
      <div className="glass-card">
        <h1>🏆Bienvenu Au PolyQuiz</h1>
        <p className="subtitle">Challenge ultime – Culture sportive & manga</p>
        <form onSubmit={handleStart}>
          <input
            type="text"
            placeholder="Entrez votre pseudo"
            value={inputPseudo}
            onChange={(e) => setInputPseudo(e.target.value)}
            autoFocus
          />
          <button type="submit">Commencer l'aventure →</button>
        </form>
        {bestScore > 0 && (
          <div className="best-score">
            🌟 Meilleur score : <strong>{bestScore}</strong>
          </div>
        )}
      </div>
    </div>
  );
};