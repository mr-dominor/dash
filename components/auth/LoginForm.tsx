"use client";

import { useState } from "react";
import { signIn } from "@/lib/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await signIn(email, password);

    if (error) {
      alert(error.message);
    } else {
      router.push("/");
    }

    setLoading(false);
  };

  return (
    <>
    <h1 className="text-4xl font-bold text-center mb-6">
    Login
  </h1>
    <form onSubmit={handleLogin} className="space-y-4">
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
        {loading ? "Logging in..." : "Login"}
      </button>
      <p className="text-sm text-zinc-400 text-center">
  Don&apos;t have an account?{" "}
  <Link href="/signup" className="text-white underline hover:opacity-80">
    Sign up
  </Link>
</p>
    </form>
    </>
  );
}