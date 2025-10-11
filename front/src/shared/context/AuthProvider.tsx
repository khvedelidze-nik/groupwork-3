import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { AccountInterface } from "../interfaces/AccountInterface";
import type { UserRoleType } from "../types/UserRoleType";
import { AuthContext } from "./AuthContext";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<AccountInterface | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("auth_user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) throw new Error("Invalid credentials");

      const data = await response.json();

      const loggedUser: AccountInterface = {
        firstName: data.firstName,
        lastName: data.lastName,
        pid: data.pid,
        phoneNumber: data.phoneNumber,
        email: data.email,
        password: "********",
        // password: data.password,
        profileImage: data.profileImage,
        role: data.role,
        address: data.address,
        vehicle: data.vehicle,
        workingDays: {
          monday: {
            startHours: data.workingDays.monday.startHours,
            endHours: data.workingDays.monday.endHours,
          },
          tuesday: {
            startHours: data.workingDays.tuesday.startHours,
            endHours: data.workingDays.tuesday.endHours,
          },
          wednesday: {
            startHours: data.workingDays.wednesday.startHours,
            endHours: data.workingDays.wednesday.endHours,
          },
          thursday: {
            startHours: data.workingDays.thursday.startHours,
            endHours: data.workingDays.thursday.endHours,
          },
          friday: {
            startHours: data.workingDays.friday.startHours,
            endHours: data.workingDays.friday.endHours,
          },
          saturday: {
            startHours: data.workingDays.saturday.startHours,
            endHours: data.workingDays.saturday.endHours,
          },
          sunday: {
            startHours: data.workingDays.sunday.startHours,
            endHours: data.workingDays.sunday.endHours,
          },
        },
      };

      setUser(loggedUser);
      localStorage.setItem("auth_user", JSON.stringify(loggedUser));

      if (loggedUser.role === "ADMIN") navigate("/admin/dashboard");
      else if (loggedUser.role === "COURIER") navigate("/courier");
      else navigate("/");
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth_user");
    navigate("/login");
  };

  const isAuthorized = (role?: UserRoleType): boolean => {
    if (!user) return false;
    if (!role) return true;
    return user.role === role;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthorized }}>
      {children}
    </AuthContext.Provider>
  );
};
