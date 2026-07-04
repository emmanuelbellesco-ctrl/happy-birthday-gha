"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Ending() {
  return (
    <main className="relative min-h-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-pink-100 via-rose-200 to-fuchsia-200">

      {/* Background Glow */}
      <div className="absolute w-[700px] h-[700px] bg-pink-300/30 blur-[180px] rounded-full"></div>

      {/* Floating Hearts */}
      <div className="absolute top-16 left-10 text-5xl animate-bounce">❤️</div>
      <div className="absolute top-32 right-16 text-4xl animate-pulse">💖</div>
      <div className="absolute bottom-20 left-24 text-5xl animate-bounce">💕</div>
      <div className="absolute bottom-16 right-20 text-4xl animate-pulse">💗</div>

      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 bg-white/60 backdrop-blur-xl rounded-[40px] shadow-2xl p-12 max-w-2xl w-[90%] text-center border border-white"
      >
        <div className="text-7xl mb-6">🎂❤️</div>

        <h1 className="text-5xl font-black bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
          Happy Birthday,
        </h1>

        <h2 className="text-6xl font-black text-pink-600 mt-2">
          Langga Ko 💖
        </h2>

        <div className="w-40 h-1 bg-pink-400 rounded-full mx-auto my-8"></div>

        <p className="text-xl text-gray-700 leading-9">
          Thank you for reading everything until the end.
          <br />
          This little website may not be perfect,
          <br />
          but every page was made with love.
          <br /><br />
          I hope today makes you smile,
          <br />
          because your smile will always be
          <span className="font-bold text-pink-600">
            {" "}my favorite.
          </span>
          ❤️
        </p>

        <motion.p
          animate={{ scale: [1, 1.05, 1] }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="mt-8 text-3xl font-bold text-rose-500"
        >
          I Love You So Much 🤍
        </motion.p>

        <Link
          href="/"
          className="inline-block mt-10 px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xl font-semibold shadow-xl hover:scale-105 transition"
        >
          Read Again 💌
        </Link>
      </motion.div>

    </main>
  );
}