"use client";

import Image from "next/image";
import Link from "next/link";

export default function Gallery() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-100 to-pink-200 py-20 px-6">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-center text-6xl font-bold text-pink-600">
          The Girl Behind My Smile ❤️
        </h1>

        <p className="text-center text-gray-600 mt-5 text-xl">
          Every picture of you is my favorite.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">

          {/* Card 1 */}
          <div className="bg-white p-5 rounded-3xl shadow-xl rotate-[-3deg] hover:rotate-0 hover:scale-105 transition duration-500">
            <Image
              src="/images/pic1.jpg"
              alt="pic1"
              width={500}
              height={600}
              className="rounded-2xl"
            />

            <p className="mt-5 text-center text-gray-700 italic">
              "One smile from you is enough to brighten my whole day." ❤️
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-5 rounded-3xl shadow-xl rotate-[3deg] hover:rotate-0 hover:scale-105 transition duration-500">
            <Image
              src="/images/pic2.jpg"
              alt="pic2"
              width={500}
              height={600}
              className="rounded-2xl"
            />

            <p className="mt-5 text-center text-gray-700 italic">
              "You look beautiful in every picture, but nothing compares to the beautiful heart you carry every day."
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-5 rounded-3xl shadow-xl rotate-[-2deg] hover:rotate-0 hover:scale-105 transition duration-500">
            <Image
              src="/images/pic5.jpg"
              alt="pic5"
              width={500}
              height={600}
              className="rounded-2xl"
            />

            <p className="mt-5 text-center text-gray-700 italic">
              "No matter how many pictures I save of you, I'll never get tired of admiring the girl I love."
            </p>
          </div>

        </div>

        <div className="text-center mt-20">
          <Link
            href="/reasons"
            className="bg-pink-500 hover:bg-pink-600 text-white px-10 py-4 rounded-full text-xl transition"
          >
            Continue ❤️
          </Link>
        </div>

      </div>

    </main>
  );
}