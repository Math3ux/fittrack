import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

interface RotaPrivadaProps {
  children: React.ReactNode;
}

export const RotaPrivada: React.FC<RotaPrivadaProps> = ({ children }) => {
  const token = useAppStore((state) => state.token);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};