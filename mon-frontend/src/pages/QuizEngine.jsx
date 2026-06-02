import { useReducer, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { useUser } from '../context/UserContext';

const initialState = {
  questions: [],
  currentIndex: 0,
  score: 0,
  status: 'idle',
};

const quizReducer = (state, action) => {
  switch (action.type) {
    case 'START_QUIZ':
      return {
        questions: action.payload.questions,
        currentIndex: 0,
        score: 0,
        status: 'active',
      };
    case 'ANSWER_QUESTION': {
      if (state.status !== 'active') return state;
      const currentQ = state.questions[state.currentIndex];
      const isCorrect = currentQ.correctAnswer === action.payload.selected;
      const newScore = isCorrect ? state.score + 1 : state.score;
      const nextIndex = state.currentIndex + 1;
      const isFinished = nextIndex >= state.questions.length;
      return {
        ...state,
        score: newScore,
        currentIndex: isFinished ? state.currentIndex : nextIndex,
        status: isFinished ? 'finished' : state.status,
      };
    }
    case 'FINISH_QUIZ':
      return { ...state, status: 'finished' };
    default:
      return state;
  }
};

export const QuizEngine = () => {
  // Appel API pour récupérer les questions (backend)
  const { data, loading, error } = useFetch('http://localhost:5000/api/questions');
  const [state, dispatch] = useReducer(quizReducer, initialState);
  const { updateBestScoreAndTime, pseudo } = useUser(); // pour mettre à jour le meilleur score localement (optionnel)
  const navigate = useNavigate();

  const [timeLeft, setTimeLeft] = useState(60);
  const intervalRef = useRef(null);
  const hasNavigated = useRef(false);

  // Nettoyage de l'intervalle au démontage
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Gestion du chronomètre
  useEffect(() => {
    if (state.status === 'active' && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            dispatch({ type: 'FINISH_QUIZ' });
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (state.status !== 'active') {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [state.status, timeLeft]);

  // Fonction pour envoyer le score au backend
  const sendScoreToBackend = async (finalScore) => {
    const token = localStorage.getItem('token');
    if (!token) {
      console.warn('Aucun token trouvé, score non envoyé');
      return;
    }
    try {
      const response = await fetch('http://localhost:5000/api/users/score', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ newScore: finalScore })
      });
      if (!response.ok) {
        console.error('Erreur lors de l\'envoi du score');
      } else {
        const data = await response.json();
        console.log('Score mis à jour :', data);
      }
    } catch (err) {
      console.error('Erreur réseau :', err);
    }
  };

  // Redirection vers les résultats quand terminé
  useEffect(() => {
    if (state.status === 'finished' && !hasNavigated.current && state.questions.length > 0) {
      hasNavigated.current = true;
      if (intervalRef.current) clearInterval(intervalRef.current);
      
      // Mettre à jour le contexte local (optionnel) et envoyer au backend
      updateBestScoreAndTime(state.score, timeLeft);
      sendScoreToBackend(state.score);
      
      navigate('/resultats', {
        state: { score: state.score, total: state.questions.length, timeLeft: timeLeft },
      });
    }
  }, [state.status, state.score, state.questions.length, timeLeft, navigate, updateBestScoreAndTime]);

  const handleStart = () => {
    if (data && data.length) {
      dispatch({ type: 'START_QUIZ', payload: { questions: data } });
      setTimeLeft(60);
      hasNavigated.current = false;
    }
  };

  const handleAnswer = (option) => {
    if (state.status !== 'active') return;
    dispatch({ type: 'ANSWER_QUESTION', payload: { selected: option } });
  };

  // Gestion des états de chargement / erreur
  if (loading) return <div className="loader">⏳ Chargement des questions depuis le serveur...</div>;
  if (error) return <div className="error">❌ Erreur : {error}</div>;
  if (!data) return null;

  // Écran de démarrage (idle)
  if (state.status === 'idle') {
    return (
      <div className="quiz-start">
        <div className="glass-card">
          <h2>⚡ Prêt à jouer ?</h2>
          <p>{data.length} questions, 60 secondes chrono !</p>
          <button onClick={handleStart}>Démarrer le quiz →</button>
        </div>
      </div>
    );
  }

  // Quiz actif
  const currentQ = state.questions[state.currentIndex];
  return (
    <div className="quiz-active">
      <div className="quiz-header">
        <div className="timer">⏱️ {timeLeft}s</div>
        <div className="progress">
          Question {state.currentIndex + 1} / {state.questions.length}
        </div>
        <div className="score">🎯 Score : {state.score}</div>
      </div>
      <div className="glass-card question-card">
        <h3>{currentQ.text}</h3>   {/* Attention : le champ s'appelle 'text' dans le backend, pas 'libelle' */}
        <div className="options">
          {currentQ.options.map((opt, idx) => (
            <button key={idx} onClick={() => handleAnswer(opt)} className="option-btn">
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};