"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { useState } from "react";

export default function Home() {
  const { data: session, status } = useSession();
  const [gmailData, setGmailData] = useState<any>(null);
  const [calendarData, setCalendarData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchGmail = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/gmail");
      const data = await res.json();
      setGmailData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCalendar = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/calendar");
      const data = await res.json();
      setCalendarData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading") {
    return <div className="p-8 text-center">Loading...</div>;
  }

  if (!session) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <h1 className="text-4xl font-bold mb-8">Google OAuth Test</h1>
        <button
          onClick={() => signIn("google")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Sign in with Google
        </button>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <div className="w-full max-w-5xl flex justify-between items-center mb-12">
        <h1 className="text-3xl font-bold text-black dark:text-white">Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium">{session.user?.email}</span>
          <button
            onClick={() => signOut()}
            className="text-sm text-red-500 hover:underline"
          >
            Sign out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <h2 className="text-xl font-bold mb-4">Gmail API</h2>
          <button
            onClick={fetchGmail}
            disabled={loading}
            className="mb-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
          >
            Fetch Emails
          </button>
          <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded overflow-auto max-h-60 text-xs">
            {gmailData ? JSON.stringify(gmailData, null, 2) : "No data fetched"}
          </pre>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <h2 className="text-xl font-bold mb-4">Calendar API</h2>
          <button
            onClick={fetchCalendar}
            disabled={loading}
            className="mb-4 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 disabled:opacity-50"
          >
            Fetch Events
          </button>
          <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded overflow-auto max-h-60 text-xs">
            {calendarData ? JSON.stringify(calendarData, null, 2) : "No data fetched"}
          </pre>
        </div>
      </div>
    </main>
  );
}
