import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface User {
  id: string;
  fullName: string;
  email: string;
  contact: string;
  role: "guest" | "admin";
}

interface StoredUser extends User {
  password: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (emailOrContact: string, password: string) => Promise<{ success: boolean; user?: User; error?: string }>;
  register: (fullName: string, email: string, contact: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (updates: { fullName?: string; email?: string; contact?: string }) => Promise<void>;
}

const USERS_KEY = "@green-narra/users";
const SESSION_KEY = "@green-narra/session";

const SEED_USERS: StoredUser[] = [
  {
    id: "admin-001",
    fullName: "Admin User",
    email: "admin@greennarra.com",
    contact: "09001234567",
    password: "admin123",
    role: "admin",
  },
  {
    id: "guest-001",
    fullName: "Juan Dela Cruz",
    email: "juan.delacruz@email.com",
    contact: "09171234567",
    password: "juan123",
    role: "guest",
  },
];

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(USERS_KEY);
        if (!raw) {
          await AsyncStorage.setItem(USERS_KEY, JSON.stringify(SEED_USERS));
        }
        const session = await AsyncStorage.getItem(SESSION_KEY);
        if (session) {
          setUser(JSON.parse(session));
        }
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const getUsers = async (): Promise<StoredUser[]> => {
    const raw = await AsyncStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : SEED_USERS;
  };

  const login = async (emailOrContact: string, password: string) => {
    const users = await getUsers();
    const match = users.find(
      (u) =>
        (u.email.toLowerCase() === emailOrContact.toLowerCase() ||
          u.contact === emailOrContact) &&
        u.password === password
    );
    if (!match) {
      return { success: false, error: "Invalid credentials. Please try again." };
    }
    const { password: _, ...sessionUser } = match;
    setUser(sessionUser);
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    return { success: true, user: sessionUser };
  };

  const register = async (fullName: string, email: string, contact: string, password: string) => {
    const users = await getUsers();
    const exists = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() || u.contact === contact
    );
    if (exists) {
      return { success: false, error: "An account with this email or contact already exists." };
    }
    const newUser: StoredUser = {
      id: `user-${Date.now()}`,
      fullName,
      email,
      contact,
      password,
      role: "guest",
    };
    users.push(newUser);
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    const { password: _, ...sessionUser } = newUser;
    setUser(sessionUser);
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    AsyncStorage.removeItem(SESSION_KEY);
  };

  const updateProfile = async (updates: { fullName?: string; email?: string; contact?: string }) => {
    if (!user) return;
    const users = await getUsers();
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx === -1) return;
    users[idx] = { ...users[idx], ...updates };
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    const { password: _, ...sessionUser } = users[idx];
    setUser(sessionUser);
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
