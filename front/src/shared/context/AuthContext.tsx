import { createContext } from "react";
import type { AuthContextInterface } from "../interfaces/AuthContextInterface";

export const AuthContext = createContext<AuthContextInterface | undefined>(
  undefined
);
