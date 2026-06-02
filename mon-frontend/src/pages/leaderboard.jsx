import { useEffect, useState } from 'react';
import { useFetch } from '../hooks/useFetch';

export const Leaderboard = () => {
  const { data: users, loading, error } = useFetch('http://localhost:5000/api/leaderboard');

  if (loading) return <div>Chargement du classement...</div>;
  if (error) return <div>Erreur : {error}</div>;

  return (
    <div className="leaderboard-container">
      <h2>🏆 Classement général</h2>
      <ul>
        {users && users.map((user, idx) => (
          <li key={user._id}>
            {idx+1}. {user.pseudo} – {user.bestScore} points
          </li>
        ))}
      </ul>
    </div>
  );
};