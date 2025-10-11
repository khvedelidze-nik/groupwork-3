import type { UserRoleType } from "../types/UserRoleType";
import type { WorkingDaysInterface } from "./WorkingDaysInterface";

export interface AccountInterface {
  firstName: string;
  lastName: string;
  pid: number;
  phoneNumber: number | undefined;
  email: string;
  password: string;
  profileImage: string | null;
  role: UserRoleType;
  address: string | null;
  vehicle: string | null;
  workingDays: WorkingDaysInterface | null;
}
