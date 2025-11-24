import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useModal } from '../../contexts/ModalContext';

interface ProtectedRouteProps {
  children: React.ReactElement;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const { setLoginModalOpen } = useModal();

  if (loading) {
    // Pode mostrar um spinner de carregamento aqui
    return <div>Carregando...</div>;
  }

  if (!isAuthenticated) {
    // Abre o modal de login
    setLoginModalOpen(true);
    // Redireciona para a página inicial
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
