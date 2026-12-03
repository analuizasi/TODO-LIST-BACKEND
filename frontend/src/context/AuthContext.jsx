import { createContext, useContext, useState } from 'react';

// Cria o contexto de autenticação
const AuthContext = createContext(null);

// Provedor que vai envolver a aplicação no App.jsx
export function AuthProvider({ children }) {
  // Estado inicial do usuário (pode começar como null ou buscar do localStorage)
  const [user, setUser] = useState(null);

  // Funções básicas de exemplo para login e logout
  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado para facilitar o uso nas rotas e componentes (ex: RequireAuth e Header)
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}