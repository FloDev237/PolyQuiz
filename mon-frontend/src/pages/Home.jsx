import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export const Home = () => {
  const [inputPseudo, setInputPseudo] = useState('');
  const { setPseudo, bestScore } = useUser();
  const navigate = useNavigate();

 // Au lieu de simplement setPseudo en local, on appelle l'API de login
  const handleStart = async (e) => {
  e.preventDefault();
  if (!inputPseudo.trim()) return;
  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pseudo: inputPseudo })
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      setPseudo(data.user.pseudo);  // contexte global
      navigate('/quiz');
    } else {
      alert(data.message);
    }
  } catch (err) {
    alert('Erreur de connexion au serveur');
  }
};

  return (
    <div className="home-container">
      <div className="glass-card">
        <h1>Bienvenu Au PolyQuiz</h1>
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
             Meilleur score : <strong>{bestScore}</strong>
          </div>
        )}
      </div>
    </div>
  );
};