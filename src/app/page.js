"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [step, setStep] = useState(0);

  return (
    <main className="relative min-h-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-pink-50 via-rose-100 to-fuchsia-100">

      {/* Glow */}
      <div className="absolute w-[700px] h-[700px] bg-pink-300/30 blur-[180px] rounded-full"></div>

      {/* Floating Hearts */}
      <div className="heart left-[10%]"></div>
      <div className="heart left-[25%] delay-1000"></div>
      <div className="heart left-[45%] delay-2000"></div>
      <div className="heart left-[65%] delay-3000"></div>
      <div className="heart left-[85%] delay-4000"></div>

      {/* Card */}
      <div className="relative z-10 backdrop-blur-2xl bg-white/40 border border-white/50 shadow-2xl rounded-[40px] p-12 max-w-2xl w-[90%] text-center">

        <div className="text-6xl mb-5">🎂</div>

        <h1 className="text-5xl font-black text-gray-800">
          Happy Birthday
        </h1>

        <h2 className="mt-3 text-6xl font-black bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 bg-clip-text text-transparent">
          Langga Ko ❤️
        </h2>

        <div className="w-40 h-1 bg-pink-400 rounded-full mx-auto my-8"></div>

        <p className="text-xl text-gray-700 leading-9">
          A little website, a thousand heartbeats,
          <br />
          and one person I love the most. 💌
        </p>

        {/* PRANK FLOW BUTTONS */}
        {step === 0 && (
          <button
            onClick={() => setStep(1)}
            className="inline-block mt-12 px-10 py-5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xl font-semibold shadow-xl hover:scale-105 transition duration-300"
          >
            Open My Love Letter 💌
          </button>
        )}

        {step === 1 && (
          <button
            onClick={() => setStep(2)}
            className="inline-block mt-12 px-10 py-5 rounded-full bg-pink-500 text-white text-xl font-semibold shadow-xl hover:scale-105 transition"
          >
            Sure na jud ka? 😏
          </button>
        )}

        {step === 2 && (
          <button
            onClick={() => setStep(3)}
            className="inline-block mt-12 px-10 py-5 rounded-full bg-rose-500 text-white text-xl font-semibold shadow-xl hover:scale-105 transition"
          >
            Sure jud ka?? 🤨
          </button>
        )}

        {step === 3 && (
          <button
            onClick={() => router.push("/letter")}
            className="inline-block mt-12 px-10 py-5 rounded-full bg-fuchsia-500 text-white text-xl font-semibold shadow-xl hover:scale-105 transition"
          >
            Kiss ka muna 😳💋
          </button>
        )}

      </div>

    </main>
  );
}