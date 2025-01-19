import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

import "./App.css";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";


const AuthComponent = () => {
  const [session, setSession] = useState(null);
  const [authMode, setAuthMode] = useState("select"); // select, email, phone
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
    });
    if (error) setMessage(error.message);
  };

  const signInWithEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: window.location.origin,
      },
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Check your email for the login link!");
    }
    setLoading(false);
  };

  const signInWithPhone = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithOtp({
      phone,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Check your phone for the OTP!");
    }
    setLoading(false);
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.verifyOtp({
      phone,
      token: otp,
      type: "sms",
    });

    if (error) {
      setMessage(error.message);
    }
    setLoading(false);
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) setMessage(error.message);
  };

  if (session) {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4">
          Welcome, {session.user.email || session.user.phone}
        </h2>
        <button
          onClick={signOut}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      {authMode === "select" && (
        <div className="space-y-4">
          <button
            onClick={signInWithGoogle}
            className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Sign in with Google
          </button>
          <button
            onClick={() => setAuthMode("email")}
            className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Sign in with Email
          </button>
          <button
            onClick={() => setAuthMode("phone")}
            className="w-full bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
          >
            Sign in with Phone
          </button>
        </div>
      )}

      {authMode === "email" && (
        <form onSubmit={signInWithEmail} className="space-y-4">
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
          >
            {loading ? "Loading..." : "Send magic link"}
          </button>
          <button
            onClick={() => setAuthMode("select")}
            className="w-full bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Back
          </button>
        </form>
      )}

      {authMode === "phone" && (
        <form onSubmit={otp ? verifyOtp : signInWithPhone} className="space-y-4">
          {!otp && (
            <input
              type="tel"
              placeholder="Phone number (e.g., +1234567890)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-2 border rounded"
            />
          )}
          {otp && (
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full p-2 border rounded"
            />
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 disabled:opacity-50"
          >
            {loading ? "Loading..." : otp ? "Verify OTP" : "Send OTP"}
          </button>
          <button
            onClick={() => {
              setAuthMode("select");
              setOtp("");
            }}
            className="w-full bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Back
          </button>
        </form>
      )}

      {message && (
        <div className="mt-4 p-2 bg-gray-100 rounded text-center">{message}</div>
      )}
    </div>
  );
};

export default AuthComponent;