import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Role = "guest" | "admin";

interface RoleContextType {
  role: Role;
  setRole: (role: Role) => void;
  isLoading: boolean;
}

const RoleContext = createContext<RoleContextType | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>("guest");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem("@green-narra/role").then((savedRole) => {
      if (savedRole === "admin" || savedRole === "guest") {
        setRoleState(savedRole);
      }
      setIsLoading(false);
    });
  }, []);

  const setRole = (newRole: Role) => {
    setRoleState(newRole);
    AsyncStorage.setItem("@green-narra/role", newRole);
  };

  return (
    <RoleContext.Provider value={{ role, setRole, isLoading }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (!context) throw new Error("useRole must be used within a RoleProvider");
  return context;
}
