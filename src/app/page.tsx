"use client";
import React from "react";

const HomePage = () => {
  return (
    <section className="relative text-center">
      <img
        src="action.jpg"
        alt="Stage lights"
        className="rounded-3xl shadow-2xl w-270 max-w-6xl mx-auto"
      />
      <div className="absolute inset-0 bg-black/50 rounded-3xl"></div>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <h2 className="text-5xl font-extrabold text-pink-400 drop-shadow-2xl">
          Lights, Camera, Action!
        </h2>
        <p className="mt-4 text-lg text-gray-200 max-w-xl">
          Every scene is a story. Every act is an emotion.
        </p>
      </div>

      <p className="mt-10 text-lg max-w-2xl mx-auto leading-relaxed">
        Welcome to DramaVerse — your personal acting space built with Next.js 15 and TailwindCSS.
      </p>
    </section>
  );
};

export default HomePage;
