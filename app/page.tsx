import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

export default function AppUI() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-purple-600 opacity-20 blur-[120px] rounded-full -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500 opacity-20 blur-[100px] rounded-full" />
      </div>

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-5 backdrop-blur-md bg-white/5 border-b border-white/10">
        <h1 className="text-xl font-semibold tracking-wide">PlayWinGive</h1>
        <div className="space-x-4">
          <Button variant="ghost">Login</Button>
          <Button className="rounded-xl">Subscribe</Button>
        </div>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center text-center py-28 px-6">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-6xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent"
        >
          Play. Win. Give Back.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-6 text-zinc-400 max-w-xl text-lg"
        >
          A premium golf experience where performance meets purpose — win rewards while making real impact.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          <Button className="mt-10 px-10 py-6 text-lg rounded-2xl bg-white text-black hover:scale-105 transition">
            Start Playing
          </Button>
        </motion.div>
      </section>

      {/* FEATURES */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-8 px-6 pb-28 max-w-6xl mx-auto"
      >
        {[
          { title: "Track Performance", desc: "Beautiful, minimal score tracking experience" },
          { title: "Win Monthly", desc: "Automated draws with real rewards" },
          { title: "Give Back", desc: "Support meaningful causes effortlessly" },
        ].map((item, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ y: -8 }}>
            <Card className="bg-white/5 border-white/10 backdrop-blur-xl rounded-2xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-zinc-400 mt-2">{item.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.section>

      {/* DASHBOARD */}
      <section className="px-6 pb-28 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Your Dashboard</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {["Subscription", "Winnings", "Charity", "Draws"].map((item, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }}>
              <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <p className="text-sm text-zinc-400">{item}</p>
                  <h3 className="text-2xl font-semibold mt-2">Overview</h3>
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
          <input className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none" placeholder="Course Name" />
          <input className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none" placeholder="Score" />
          <Button className="w-full py-5 rounded-xl">Submit Score</Button>
        </div>
      </section>

      {/* CHARITY */}
      <section className="px-6 pb-28 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Choose Your Impact</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {["Education", "Healthcare", "Environment"].map((c, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }}>
              <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold">{c}</h3>
                  <Button className="mt-4 rounded-xl">Select</Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DRAW */}
      <section className="px-6 pb-28 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Monthly Draw</h2>

        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className="bg-gradient-to-br from-white/10 to-white/5 border-white/10 backdrop-blur-xl">
            <CardContent className="p-10">
              <p className="text-zinc-400">Next Draw: 30th</p>
              <h3 className="text-4xl font-bold mt-2">₹50,000</h3>
              <Button className="mt-6 px-8 py-5 rounded-xl">View Details</Button>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="text-center pb-28">
        <h2 className="text-3xl font-bold">Make Every Game Matter</h2>
        <Button className="mt-6 px-10 py-6 text-lg rounded-2xl bg-white text-black hover:scale-105">
          Join Now
        </Button>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 border-t border-white/10 text-zinc-500">
        © 2026 PlayWinGive
      </footer>
    </div>
  );
}
