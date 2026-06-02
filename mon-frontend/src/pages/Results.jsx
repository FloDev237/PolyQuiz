import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { pseudo, bestScore, bestTime } = useUser();
  const { score = 0, total = 10 } = location.state || {};

  const ratio = useMemo(() => {
    return total > 0 ? (score / total) * 100 : 0;
  }, [score, total]);

  // Formater le temps (secondes) en MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleReplay = () => {
    navigate('/quiz');
  };

  const handleHome = () => {
    navigate('/');
  };

  return (
    <div className="results-container">
      <div className="glass-card results-card">
        <h1>📊 Résultats</h1>
        <p className="pseudo">Joueur : <strong>{pseudo}</strong></p>
        <div className="score-detail">
          <span>Score final :</span>
          <span className="big-score">{score} / {total}</span>
        </div>
        <div className="ratio">
          📈 Taux de réussite : {ratio.toFixed(1)}%
        </div>
        <div className="best">
          🏅 Meilleur score : {bestScore} / {total}
          {bestTime > 0 && (
            <span className="best-time">  (⏱️ {formatTime(bestTime)} restant)</span>
          )}
        </div>
        <div className="actions">
          <button onClick={handleReplay}>🔄 Rejouer</button>
          <button onClick={handleHome}>🏠 Accueil</button>
        </div>
      </div>
    </div>
  );
};