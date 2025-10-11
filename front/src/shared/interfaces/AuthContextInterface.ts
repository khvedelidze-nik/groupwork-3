import type { UserRoleType } from "../types/UserRoleType";
import type { AccountInterface } from "./AccountInterface";

export interface AuthContextInterface {
  user: AccountInterface | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthorized: (role?: UserRoleType) => boolean;
}
