import { useContext } from "react";
import type { AuthContextInterface } from "../interfaces/AuthContextInterface";
import { AuthContext } from "../context/AuthContext";

const useAuth = (): AuthContextInterface => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth უნდა იყოს AuthProvider-ში");
  return context;
};

export default useAuth;
