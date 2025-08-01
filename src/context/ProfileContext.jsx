import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const ProfileContext = createContext();

export const ProfileProvider = ({ children }) => {
  const { user: authUser } = useAuth();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // On mount, prefer localStorage, else AuthContext
    const stored = localStorage.getItem("profileUser");
    if (stored) {
      setUser(JSON.parse(stored));
    } else if (authUser) {
      const { displayName, photoURL, email } = authUser;
      const initial = { displayName, photoURL, email };
      setUser(initial);
      localStorage.setItem("profileUser", JSON.stringify(initial));
    }
    // eslint-disable-next-line
  }, [authUser]);

  const updateUserProfile = ({ displayName, photoURL }) => {
    const updated = { ...user, displayName, photoURL };
    setUser(updated);
    localStorage.setItem("profileUser", JSON.stringify(updated));
  };

  return (
    <ProfileContext.Provider value={{ user, updateUserProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => useContext(ProfileContext);
