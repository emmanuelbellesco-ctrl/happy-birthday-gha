"use client";

import { useState } from "react";
import Link from "next/link";

export default function Letter() {
  const [open, setOpen] = useState(false);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-200 via-pink-100 to-sky-100 overflow-hidden">

      {!open ? (
        <div onClick={() => setOpen(true)} className="cursor-pointer group">

          {/* Envelope */}
          <div className="relative w-80 h-56">

            <div className="absolute bottom-0 w-full h-40 bg-pink-300 rounded-b-xl shadow-2xl"></div>

            <div className="absolute top-0 w-0 h-0 border-l-[160px] border-r-[160px] border-b-[90px] border-l-transparent border-r-transparent border-b-pink-400 group-hover:-rotate-6 transition duration-500 origin-top"></div>

            <div className="absolute top-24 left-1/2 -translate-x-1/2 text-5xl animate-pulse">
              ❤️
            </div>

          </div>

          <p className="text-center mt-10 text-2xl text-pink-700 font-semibold">
            Tap to Open 💌
          </p>

        </div>
      ) : (

        <div className="bg-white/70 backdrop-blur-xl rounded-[40px] p-10 max-w-3xl shadow-2xl">

          <h1 className="text-5xl font-bold text-center text-pink-600">
            💌 To My Langga
          </h1>

          <p className="mt-8 text-xl leading-10 text-gray-700">

            Happy Birthday, Gha. ❤️

            <br /><br />

            Every moment with you is something I truly cherish,
            but today holds an even deeper meaning. 
            It's the day an amazing person came into this world,
            and I'm so grateful that person is you.

            <br /><br />

            Thank you for always bringing me comfort and making me smile when I need it the most.
            Even when you're being a little grumpy or when you're upset with me, you still
            choose to love me, and that means everything to me. Thank you for giving me
            something to look forward to every day and for making my life feel more complete just by being in it.

            <br /><br />

            I hope this little website reminds you
            how deeply you are loved.

            <br /><br />

            Happy Birthday, Langga.

            <br /><br />

            I love you always Charllote Gabrielle Almaril. ❤️

          </p>

          {/* BUTTON */}
          <div className="text-center mt-10">
            <Link
              href="/gallery"
              className="inline-block bg-pink-500 hover:bg-pink-600 text-white px-10 py-4 rounded-full text-xl transition"
            >
              See Something Special ❤️
            </Link>
          </div>

        </div>

      )}

    </main>
  );
}