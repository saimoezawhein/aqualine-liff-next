"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import liff from "@line/liff";

const LIFF_ID = "2009872919-lcK3GIlc";

interface LiffContextType {
  isLoggedIn: boolean;
  isInClient: boolean;
  isReady: boolean;
  error: string | null;
  userId: string | null;
  displayName: string | null;
  pictureUrl: string | null;
  closeLiff: () => void;
}

const LiffContext = createContext<LiffContextType>({
  isLoggedIn: false,
  isInClient: false,
  isReady: false,
  error: null,
  userId: null,
  displayName: null,
  pictureUrl: null,
  closeLiff: () => {},
});

export function useLiff() {
  return useContext(LiffContext);
}

export function LiffProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isInClient, setIsInClient] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [pictureUrl, setPictureUrl] = useState<string | null>(null);

  useEffect(() => {
    const initLiff = async () => {
      try {
        await liff.init({ liffId: LIFF_ID });

        setIsInClient(liff.isInClient());
        setIsLoggedIn(liff.isLoggedIn());

        if (liff.isLoggedIn()) {
          const profile = await liff.getProfile();
          setUserId(profile.userId);
          setDisplayName(profile.displayName);
          setPictureUrl(profile.pictureUrl || null);
          setIsReady(true);
        } else {
          // Not logged in - trigger LINE login
          // This will redirect and come back with login
          liff.login();
        }
      } catch (err) {
        console.error("LIFF initialization failed:", err);
        setError(err instanceof Error ? err.message : "LIFF init failed");
        // Still set ready so the app can show in demo mode
        setIsReady(true);
      }
    };

    initLiff();
  }, []);

  const closeLiff = () => {
    if (liff.isInClient()) {
      liff.closeWindow();
    }
  };

  return (
    <LiffContext.Provider
      value={{
        isLoggedIn,
        isInClient,
        isReady,
        error,
        userId,
        displayName,
        pictureUrl,
        closeLiff,
      }}
    >
      {children}
    </LiffContext.Provider>
  );
}
