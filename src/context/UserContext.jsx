import { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [pseudo, setPseudo] = useState(null);
  const [bestScore, setBestScore] = useState(0);

  const updateBestScore = (newScore) => {
    setBestScore(prev => (newScore > prev ? newScore : prev));
  };

  return (
    <UserContext.Provider value={{ pseudo, setPseudo, bestScore, updateBestScore }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);