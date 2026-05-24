import { useState, useEffect } from "react";

export function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  const checkAuth = () => {
    const token = localStorage.getItem("stUserToken");
    const name = localStorage.getItem("stUserName");

    if (token) {
      setIsLoggedIn(true);
      setUserName(name || "User");
    } else {
      setIsLoggedIn(false);
      setUserName("");
    }
  };

  useEffect(() => {
    // Initial check
    checkAuth();

    // Listen for localStorage changes (even from other tabs)
    const handleStorageChange = (e) => {
      if (e.key === "stUserToken" || e.key === "stUserName") {
        checkAuth();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    // Custom event for same tab updates
    window.addEventListener("authChange", checkAuth);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("authChange", checkAuth);
    };
  }, []);

  return { isLoggedIn, userName };
}