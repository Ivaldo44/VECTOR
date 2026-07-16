import React from "react";
import { LoginPage } from "./LoginPage";

interface AuthProps {
  onAuthSuccess?: () => void;
  initialMode?: "login" | "register";
}

export const Auth: React.FC<AuthProps> = ({ onAuthSuccess, initialMode }) => {
  return <LoginPage onBypassLogin={onAuthSuccess} initialMode={initialMode} />;
};

// Re-export VectorLogo and other utilities to maintain backwards compatibility
export { VectorLogo } from "./LoginPage";
