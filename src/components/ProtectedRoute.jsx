import { Navigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export const ProtectedRoute = ({ children }) => {
  const { pseudo } = useUser();
  return pseudo ? children : <Navigate to="/" replace />;
};