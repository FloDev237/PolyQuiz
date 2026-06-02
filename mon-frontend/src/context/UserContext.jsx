import { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [pseudo, setPseudo] = useState(null);
  const [bestScore, setBestScore] = useState(0);
  const [bestTime, setBestTime] = useState(0); // temps restant (en secondes)

  const updateBestScoreAndTime = (newScore, newTimeRemaining) => {
    setBestScore(prev => {
      if (newScore > prev) {
        setBestTime(newTimeRemaining);
        return newScore;
      }
      // Si égalité, on garde le meilleur temps (le plus grand temps restant = le plus rapide)
      if (newScore === prev && newTimeRemaining > bestTime) {
        setBestTime(newTimeRemaining);
      }
      return prev;
    });
  };

  return (
    <UserContext.Provider value={{ pseudo, setPseudo, bestScore, bestTime, updateBestScoreAndTime }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);