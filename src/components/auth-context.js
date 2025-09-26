import { createContext, useContext, useState } from "react";

const AuthContext = createContext(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// Mock users for demo
const mockUsers = {
  "admin@medispa.com": {
    id: "1",
    name: "Dr. Sarah Johnson",
    email: "admin@medispa.com",
    role: "admin",
    avatar:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face",
  },
  "provider@medispa.com": {
    id: "2",
    name: "Dr. Michael Chen",
    email: "provider@medispa.com",
    role: "provider",
    avatar:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face",
  },
  "reception@medispa.com": {
    id: "3",
    name: "Emma Williams",
    email: "reception@medispa.com",
    role: "reception",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b332b82?w=150&h=150&fit=crop&crop=face",
  },
  "client@medispa.com": {
    id: "4",
    name: "Jessica Martinez",
    email: "client@medispa.com",
    role: "client",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const mockUser = mockUsers[email];
    if (mockUser && password === "demo123") {
      setUser(mockUser);
    } else {
      throw new Error("Invalid credentials");
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
