import React, { useState } from "react";
import { X } from "lucide-react";

export default function AuthModal({ mode, setMode, onClose, setCurrentUser }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = () => {
    if (!username || !email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find((u) => u.username === username)) {
      setError("Username already exists");
      return;
    }

    const newUser = { username, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    setCurrentUser(newUser);
    onClose();
  };

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (!user) {
      setError("Invalid username or password");
      return;
    }
    localStorage.setItem("currentUser", JSON.stringify(user));
    setCurrentUser(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="relative bg-white rounded-3xl shadow-2xl w-96 p-8 border border-blue-100 transition-all duration-500 transform scale-100 hover:scale-[1.02]">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-amber-700 hover:text-amber-900 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <h2 className="text-3xl font-extrabold text-amber-900 mb-2 text-center">
          {mode === "login" ? "Welcome Back!" : "Create Account"}
        </h2>
        <p className="text-amber-800 text-center mb-6 text-sm">
          {mode === "login" ? "Login" : "Sign up "}
        </p>

        {/* Error Message */}
        {error && (
          <p className="text-red-500 bg-red-50 border border-red-200 rounded-md py-2 mb-3 text-sm text-center">
            {error}
          </p>
        )}

        {/* Input Fields */}
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border border-amber-200 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
          />

          {mode === "signup" && (
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-amber-200 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
            />
          )}

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-amber-200 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
          />

          {mode === "signup" && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-amber-200 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-300"
            />
          )}
        </div>

        {/* Submit Button */}
        <button
          onClick={mode === "login" ? handleLogin : handleSignup}
          className="w-full bg-[#FFE082] text-amber-800 font-semibold py-2 rounded-lg mt-5  transition-all duration-300"
        >
          {mode === "login" ? "Login" : "Sign Up"}
        </button>

        {/* Switch Mode */}
        <p className="mt-4 text-center text-sm text-amber-700 cursor-pointer hover:underline">
          {mode === "login" ? (
            <span
              onClick={() => {
                setMode("signup");
                setError("");
              }}
            >
              Don’t have an account? <strong>Sign Up</strong>
            </span>
          ) : (
            <span
              onClick={() => {
                setMode("login");
                setError("");
              }}
            >
              Already have an account? <strong>Login</strong>
            </span>
          )}
        </p>
      </div>
    </div>
  );
}
