import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { account } from "@/lib/appwrite";
import { ID } from "appwrite";

/* ---------------- TYPES ---------------- */

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

/* ---------------- CONTEXT ---------------- */

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

/* ---------------- PROVIDER ---------------- */

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /* 🔁 SESSION CHECK (page refresh support) */
  useEffect(() => {
    const getSession = async () => {
      try {
        const acc = await account.get();

        setUser({
          id: acc.$id,
          name: acc.name,
          email: acc.email,
        });
      } catch {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    getSession();
  }, []);

  /* 🔐 LOGIN */
  const login = async (email: string, password: string) => {
    await account.createEmailPasswordSession(email, password);

    const acc = await account.get();
    setUser({
      id: acc.$id,
      name: acc.name,
      email: acc.email,
    });
  };

  /* 🆕 SIGNUP (NO AUTO LOGIN) */
  const signup = async (name: string, email: string, password: string) => {
    await account.create(ID.unique(), email, password, name);
    // ❌ NO login() here
  };

  /* 🚪 LOGOUT */
  const logout = async () => {
    await account.deleteSession("current");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, signup, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
