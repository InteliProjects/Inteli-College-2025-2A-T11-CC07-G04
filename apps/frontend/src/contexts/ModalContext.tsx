import React, { createContext, useState, useContext, ReactNode } from 'react';

// Tipagem para o valor do contexto do modal
interface ModalContextType {
  isLoginModalOpen: boolean;
  setLoginModalOpen: (isOpen: boolean) => void;
  isRegisterModalOpen: boolean;
  setRegisterModalOpen: (isOpen: boolean) => void;
}

// Criação do Contexto do Modal
const ModalContext = createContext<ModalContextType | undefined>(undefined);

// Props do Provider
interface ModalProviderProps {
  children: ReactNode;
}

// Componente Provider do Modal
export const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setRegisterModalOpen] = useState(false);

  const value = {
    isLoginModalOpen,
    setLoginModalOpen,
    isRegisterModalOpen,
    setRegisterModalOpen,
  };

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
};

// Hook customizado para usar o contexto do modal
export const useModal = () => {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error('useModal deve ser usado dentro de um ModalProvider');
  }
  return context;
};
