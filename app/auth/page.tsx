"use client";

<<<<<<< HEAD
import AuthPage from '@/components/auth/AuthPage';

export default function LoginPage() {
    return <AuthPage />;
}
=======
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Feather,
  Sun,
  Ghost,
  History,
  SlidersHorizontal,
} from "lucide-react";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import { useTheme } from "@/components/ThemeProvider";

// --- Noise Background ---
const NoiseBackground = () => (
  <div
    className="pointer-events-none absolute inset-0 z-[1] opacity-[0.03] mix-blend-overlay"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
    }}
  />
);

export default function FinalPolishPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const [showSignIn, setShowSignIn] = useState(false);

  const handleGuest = () => {
    localStorage.setItem("userId", `guest_${Date.now()}`);
    localStorage.setItem("username", `Guest${Math.floor(Math.random() * 9999)}`);
    localStorage.setItem("isGuest", "true");
    router.push("/home");
  };

  const handleEnter = () => {
    const userId = localStorage.getItem("userId");
    if (userId) router.push("/home");
    else {
      setShowSignIn(true);
    }
  };

  return (
    <div
      className={`relative min-h-screen overflow-hidden font-sans ${
        theme === "dark"
          ? "bg-black text-white"
          : theme === "light"
          ? "bg-white text-black"
          : "bg-[#FFFCF8] text-[#4A4A4A]"
      }`}
    >
      {theme === "default" && <NoiseBackground />}

      {/* --- Glow Background --- */}
      {theme === "default" && (
        <>
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-orange-200 via-pink-200 to-yellow-100 blur-[120px] opacity-50 z-0"
          />
        </>
      )}

      {/* --- Nav --- */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-8">
        <div className="p-2 rounded-full backdrop-blur-md border bg-white/40">
          <Feather className="w-5 h-5 text-orange-400" />
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setShowSignIn(!showSignIn)}
            className="px-6 py-2 rounded-full text-sm backdrop-blur-md bg-white/50 border border-orange-100/50 text-orange-600"
          >
            {showSignIn ? "Close" : "Sign In"}
          </button>
        </div>
      </nav>

      {/* --- HERO (FIXED ALIGNMENT) --- */}
      <main className="relative z-20 flex min-h-[70vh] items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex flex-col items-center text-center max-w-2xl"
        >
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 backdrop-blur-xl bg-white/40 border border-white/40">
            <Sun className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-medium text-orange-800/70">
              Your daily moment of calm.
            </span>
          </div>

          {/* Heading */}
          <h1 className="mb-6 text-6xl md:text-7xl font-serif leading-[1.1] tracking-tight">
            Simply live in <br />
            <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
              the gentle now.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mb-12 text-xl text-[#888]">Your personal space.</p>

          {/* CTAs */}
          <div className="flex flex-col items-center gap-4">
            <button
              onClick={handleEnter}
              className="flex items-center gap-3 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 px-10 py-5 text-lg text-white shadow-lg"
            >
              Enter Your Halo <ArrowRight />
            </button>

            <button
              onClick={handleGuest}
              className="flex items-center gap-2 text-sm text-stone-500 hover:text-orange-600"
            >
              <Ghost className="w-4 h-4" />
              Continue as Guest
            </button>
          </div>
        </motion.div>
      </main>

      {/* --- Bottom Features --- */}
      <div className="absolute bottom-12 w-full flex justify-center gap-16 text-[#666]">
        <HoverIcon icon={Ghost} text="Ghost Mode" />
        <HoverIcon icon={History} text="Time Travel" />
        <HoverIcon icon={SlidersHorizontal} text="Orbit" />
      </div>
    </div>
  );
}

// --- Hover Icon ---
const HoverIcon = ({
  icon: Icon,
  text,
}: {
  icon: React.ComponentType<{ className?: string }>;
  text: string;
}) => (
  <div className="flex flex-col items-center gap-3 cursor-pointer">
    <div className="p-3 rounded-full bg-gradient-to-r from-orange-600 to-pink-600 shadow-lg">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <span className="text-xs font-bold tracking-widest uppercase">{text}</span>
  </div>
);
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
