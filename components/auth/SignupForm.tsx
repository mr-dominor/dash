"use client";

import { useState } from "react";
import { signUp } from "@/lib/auth";
import Link from "next/link";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await signUp(email, password);

    if (error) {
      alert(error.message);
    } else {
      alert("Check your email to confirm signup");
    }

    setLoading(false);
  };

  return (
    <>
    <h1 className="text-4xl font-bold text-center mb-6">
    Sign Up
  </h1>
    <form onSubmit={handleSignup} className="space-y-4">
      <input
        className="w-full p-3 bg-white/5 border border-white/10 rounded-xl"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="w-full p-3 bg-white/5 border border-white/10 rounded-xl"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        disabled={loading}
        className="w-full p-3 bg-white text-black rounded-xl"
      >
        {loading ? "Creating..." : "Create Account"}
      </button>
      <p className="text-sm text-zinc-400 text-center">
  Already have an account?{" "}
  <Link href="/login" className="text-white underline hover:opacity-80">
    Login
  </Link>
</p>
    </form>
  </>
  );
}