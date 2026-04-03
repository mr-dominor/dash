"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

export default function AppUI() {
  const router = useRouter();

  // ✅ SESSION CHECK
  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/login");
      }
    };

    checkSession();

    // ✅ LISTEN FOR AUTH CHANGES (logout etc.)
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!session) {
          router.push("/login");
        }
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [router]);

  const handleLoginButton = () => {
    router.push("/login");
  };

  // ✅ HARDCODED DASHBOARD DATA
  const dashboardData = [
    {
      title: "Subscription",
      value: "Active",
      sub: "Renews May 12",
    },
    {
      title: "Winnings",
      value: "₹12,500",
      sub: "Pending payout",
    },
    {
      title: "Charity",
      value: "Education Fund",
      sub: "20% contribution",
    },
    {
      title: "Draws",
      value: "3 Entries",
      sub: "Next: 30th April",
    },
  ];

  // ✅ HARDCODED CHARITIES
  const charities = [
    {
      name: "Education Fund",
      desc: "Support underprivileged students",
    },
    {
      name: "Health Aid",
      desc: "Medical support for families",
    },
    {
      name: "Green Earth",
      desc: "Environmental sustainability",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-purple-600 opacity-20 blur-[120px] rounded-full -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500 opacity-20 blur-[100px] rounded-full" />
      </div>

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-5 backdrop-blur-md bg-white/5 border-b border-white/10">
        <h1 className="text-xl font-semibold tracking-wide">
          PlayWinGive
        </h1>
        <div className="space-x-4">
          <Button variant="ghost" onClick={handleLoginButton}>
            Login
          </Button>
          <Button className="rounded-xl">Subscribe</Button>
        </div>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center text-center py-28 px-6">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent"
        >
          Play. Win. Give Back.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-6 text-zinc-400 max-w-xl text-lg"
        >
          A premium golf experience where performance meets purpose.
        </motion.p>

        <Button className="mt-10 px-10 py-6 text-lg rounded-2xl bg-white text-black hover:scale-105">
          Start Playing
        </Button>
      </section>

      {/* FEATURES */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        className="grid md:grid-cols-3 gap-8 px-6 pb-28 max-w-6xl mx-auto"
      >
        {["Track Performance", "Win Monthly", "Give Back"].map(
          (item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="p-6 bg-white/5 border border-white/10 rounded-2xl"
            >
              <h3 className="text-xl font-semibold">{item}</h3>
              <p className="text-zinc-400 mt-2">
                Clean and modern experience.
              </p>
            </motion.div>
          )
        )}
      </motion.section>

      {/* DASHBOARD */}
      <section className="px-6 pb-28 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Your Dashboard</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {dashboardData.map((item, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }}>
              <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <p className="text-sm text-zinc-400">
                    {item.title}
                  </p>
                  <h3 className="text-2xl font-semibold mt-2">
                    {item.value}
                  </h3>
                  <p className="text-sm text-zinc-500 mt-1">
                    {item.sub}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SCORE ENTRY */}
      <section className="px-6 pb-28 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Enter Score</h2>

        <div className="space-y-4">
          <input
            defaultValue="Pebble Beach Golf Links"
            className="w-full p-4 bg-white/5 border border-white/10 rounded-xl"
          />

          <input
            defaultValue="72"
            className="w-full p-4 bg-white/5 border border-white/10 rounded-xl"
          />

          <Button className="w-full py-5 rounded-xl">
            Submit Score
          </Button>
        </div>
      </section>

      {/* CHARITY */}
      <section className="px-6 pb-28 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">
          Choose Your Impact
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {charities.map((c, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }}>
              <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold">{c.name}</h3>
                  <p className="text-sm text-zinc-400 mt-1">
                    {c.desc}
                  </p>
                  <Button className="mt-4 rounded-xl">
                    Select
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DRAW */}
      <section className="px-6 pb-28 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">
          Monthly Draw
        </h2>

        <Card className="bg-gradient-to-br from-white/10 to-white/5 border-white/10">
          <CardContent className="p-10">
            <p className="text-zinc-400">
              Next Draw: 30th April
            </p>
            <h3 className="text-4xl font-bold mt-2">₹50,000</h3>
            <p className="text-sm text-zinc-500 mt-2">
              Jackpot rolling from last month
            </p>
            <Button className="mt-6 px-8 py-5 rounded-xl">
              View Details
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 border-t border-white/10 text-zinc-500">
        © 2026 PlayWinGive
      </footer>
    </div>
  );
}