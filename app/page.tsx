"use client";

import { useEffect, useMemo, useState } from "react";
import liff from "@line/liff";

// Edit this value directly if you want to set LIFF ID in code.
const LIFF_ID = "2009872919-lcK3GIlc";

type LiffProfile = {
  userId: string;
  displayName: string;
  pictureUrl?: string;
  statusMessage?: string;
};

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [profile, setProfile] = useState<LiffProfile | null>(null);

  const liffId = useMemo(() => process.env.NEXT_PUBLIC_LIFF_ID ?? LIFF_ID, []);

  useEffect(() => {
    const initLiff = async () => {
      if (!liffId) {
        setError("Missing NEXT_PUBLIC_LIFF_ID. Add it to .env.local and restart dev server.");
        setLoading(false);
        return;
      }

      try {
        await liff.init({ liffId });
        const isLoggedIn = liff.isLoggedIn();
        setLoggedIn(isLoggedIn);

        if (isLoggedIn) {
          const userProfile = await liff.getProfile();
          setProfile(userProfile);
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to initialize LIFF.";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    void initLiff();
  }, [liffId]);

  const onLogin = () => {
    if (!liffId) {
      setError("Cannot login without NEXT_PUBLIC_LIFF_ID.");
      return;
    }

    liff.login();
  };

  const onLogout = () => {
    liff.logout();
    window.location.reload();
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900 sm:px-8">
      <div className="mx-auto w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8">
        <h1 className="text-2xl font-bold">Next.js + LIFF Starter</h1>
        <p className="mt-2 text-sm text-slate-600">Use this page to confirm your LIFF app is initialized and logged in correctly.</p>

        <div className="mt-6 space-y-2 text-sm">
          <p>
            <span className="font-semibold">LIFF ID:</span> {liffId || "(not set)"}
          </p>
          <p>
            <span className="font-semibold">Status:</span>{" "}
            {loading ? "Initializing..." : loggedIn ? "Logged in" : "Not logged in"}
          </p>
          {error && <p className="rounded-md bg-rose-50 p-3 text-rose-700">{error}</p>}
        </div>

        <div className="mt-6 flex gap-3">
          {!loggedIn ? (
            <button
              type="button"
              onClick={onLogin}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
              disabled={loading}
            >
              Login with LINE
            </button>
          ) : (
            <button
              type="button"
              onClick={onLogout}
              className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-300"
            >
              Logout
            </button>
          )}
        </div>

        {profile && (
          <section className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h2 className="text-lg font-semibold">Profile</h2>
            <div className="mt-3 flex items-center gap-3">
              {profile.pictureUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={profile.pictureUrl} alt="Profile" className="h-14 w-14 rounded-full object-cover" />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-200 text-xs text-slate-600">
                  no image
                </div>
              )}
              <div className="text-sm">
                <p>
                  <span className="font-semibold">Display Name:</span> {profile.displayName}
                </p>
                <p>
                  <span className="font-semibold">User ID:</span> {profile.userId}
                </p>
                <p>
                  <span className="font-semibold">Status Message:</span> {profile.statusMessage || "-"}
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
