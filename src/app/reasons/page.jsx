"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Reasons() {
  const router = useRouter();

  const reasons = [
    "I like you because you're always open and honest with me. No matter how far we are, you always make me feel close to you. 🤍",
    "I like how you always take time to listen to me, no matter how busy you are. 💖",
    "I like waking up and looking forward to your messages. They make my day so much better. 💌",
    "You believe in me, and that belief quietly gives me strength on days I doubt myself. 🤍✨",
    "I like your smile, it still gives me butterflies, even if I only get to see it on my screen.",
    "You never give up on me even when I’m being stubborn, and that kind of patience makes me feel truly valued. 🤍💪",
    "You understand me even in silence 🤍",
    "You are my favorite person, the one who makes ordinary moments feel a little more meaningful. ❤️",
    "You inspire me to be better, not by trying, but simply by being who you are. ✨",
    "I like how comfortable I feel whenever we're talking, like distance doesn't even exist. 🌸",

    "Your smile is my favorite view, the kind that quietly turns my whole day better without trying. 😊",
    "You get annoyed easily, hehe, but that’s just part of what makes you real and lovable to me. 🤍",
    "I love how independent you are, but I hope you know you don't always have to carry everything alone. 🫶",
    "I admire how you face every challenge with courage, even when things don't go your way. 🌼",
    "I choose you every day, not because I have to, but because every reason always leads me back to you. 🤍",
    "You are my happiness, the kind that shows up even in ordinary days and quietly makes everything feel better. 🤍✨",
    "I like how genuine you are. Everything about you feels real, and that's rare. ✨",
    "I like that even though we're far apart, my heart feels closer to you every day. ☀️",
    "I like you because every day I spend getting to know you makes me admire you even more. 🫶",
    "Most of all, I like you because distance has never changed how I feel. It only reminds me that some people are worth waiting for, and you're one of them. ❤️"
  ];

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const [pauseDone, setPauseDone] = useState(false);

  const next = () => {
    const nextIndex = index + 1;

    // pause at 10th slide
    if (nextIndex === 10 && !pauseDone) {
  setIndex(nextIndex);
  setPaused(true);
  return;
}
    // go to ending after last slide
    if (nextIndex >= reasons.length) {
      router.push("/end");
      return;
    }

    setDirection(1);
    setIndex(nextIndex);
  };

  const prev = () => {
    setDirection(-1);
    setIndex((prev) => Math.max(prev - 1, 0));
  };

  const continueReading = () => {
  setPaused(false);
  setPauseDone(true);
};

  return (
    <main className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-rose-100 to-pink-200 overflow-hidden px-6">

      {/* BACKGROUND EFFECTS */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-pink-300 blur-3xl rounded-full opacity-30 top-10 left-10"></div>
        <div className="absolute w-[600px] h-[600px] bg-rose-300 blur-3xl rounded-full opacity-20 bottom-10 right-10"></div>

        <div className="absolute top-10 left-10 text-4xl animate-bounce">❤️</div>
        <div className="absolute bottom-10 right-10 text-3xl animate-pulse">💖</div>
      </div>

      {/* BOOK */}
      <div className="relative w-full max-w-2xl perspective">

        <AnimatePresence mode="wait">

          {!paused ? (
            <motion.div
              key={index}
              initial={{
                rotateY: direction === 1 ? 90 : -90,
                opacity: 0,
                scale: 0.9
              }}
              animate={{
                rotateY: 0,
                opacity: 1,
                scale: 1
              }}
              exit={{
                rotateY: direction === 1 ? -90 : 90,
                opacity: 0,
                scale: 0.9
              }}
              transition={{ duration: 0.6 }}
              className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-12 text-center"
            >
              <h1 className="text-2xl font-bold text-pink-600 mb-6">
                ❤️ 20 Reasons Why I Love You
              </h1>

              <p className="text-xl text-gray-800 min-h-[120px]">
                {reasons[index]}
              </p>

              <p className="text-gray-400 mt-6">
                {index + 1} / {reasons.length}
              </p>

              <div className="flex justify-between mt-8">
                <button
                  onClick={prev}
                  className="px-6 py-2 bg-gray-200 rounded-full"
                >
                  ⬅ Prev
                </button>

                <button
                  onClick={next}
                  className="px-6 py-2 bg-pink-500 text-white rounded-full"
                >
                  Next ➡
                </button>
              </div>
            </motion.div>
          ) : (
            // PAUSE SCREEN
            <motion.div
              key="pause"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-12 text-center"
            >
              <h2 className="text-2xl font-bold text-pink-600 mb-4">
                Wait 😳 inhale exhale ka muna, bilis mo bumasa
              </h2>

              <p className="text-lg text-gray-700 leading-8">
                inhale... 🌬️<br />
                exhale... 😮‍💨<br />
                inhale... 🌬️<br />
                exhale... 😮‍💨<br />
                jay kana mag continue? 😏
              </p>

              <button
                onClick={continueReading}
                className="mt-6 px-6 py-2 bg-pink-500 text-white rounded-full"
              >
                Okay na? Continue 💖
              </button>
            </motion.div>
          )}

        </AnimatePresence>

      </div>

      <style jsx>{`
        .perspective {
          perspective: 1200px;
        }
      `}</style>

    </main>
  );
}