"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import Image from "next/image";

export default function ProposalPage() {
  const [clickCount, setClickCount] = useState(0);
  const [isRunaway, setIsRunaway] = useState(false);
  const [celebrated, setCelebrated] = useState(false);
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const noTexts = [
    "No",
    "Are you sure? 🥺",
    "Think again... 🙄",
    "Pleeaaaase? ❤️",
    "You're breaking my heart 💔",
    "Okay, now you're just being mean! 😂",
  ];

  const handleNoClick = () => {
    if (clickCount < 5) {
      setClickCount(clickCount + 1);
    }
    if (clickCount === 4) {
      setIsRunaway(true);
    }
  };

  const handleNoHover = () => {
    if (isRunaway) {
      // Get safe boundaries - button is ~140px wide and ~50px tall
      const buttonWidth = 140;
      const buttonHeight = 50;
      const padding = 16;
      const maxX = Math.max(0, window.innerWidth - buttonWidth - padding);
      const maxY = Math.max(0, window.innerHeight - buttonHeight - padding);

      const randomX = Math.random() * maxX;
      const randomY = Math.random() * maxY;

      setButtonPosition({ x: randomX, y: randomY });
    }
  };

  const handleYesClick = () => {
    setCelebrated(true);
    triggerConfetti();
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0.5, y: 0.5 },
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        spread: 100,
        origin: { x: 0.2, y: 0.5 },
      });
    }, 200);

    setTimeout(() => {
      confetti({
        particleCount: 50,
        spread: 100,
        origin: { x: 0.8, y: 0.5 },
      });
    }, 400);
  };

  if (celebrated) {
    return (
      <div className="min-h-svh w-full bg-linear-to-br from-pink-50 via-white to-purple-50 flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center px-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-8">
            <div className="text-6xl sm:text-7xl md:text-8xl">💕</div>
          </motion.div>
          <motion.h1
            className="font-playfair text-4xl sm:text-5xl md:text-7xl mb-6 text-gray-900 leading-tight"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2.5 }}>
            I knew you couldn't say no!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-base sm:text-lg md:text-2xl text-gray-600 font-light mb-2">
            You just made me the happiest person alive ✨
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-sm sm:text-base md:text-lg text-gray-500 italic">
            Forever starts now...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-svh w-screen bg-linear-to-br from-pink-50 via-white to-purple-50 flex flex-col">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full px-4 sm:px-6 md:px-8 py-3 sm:py-4 border-b border-gray-200/50 backdrop-blur-sm bg-white/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="relative w-8 h-8 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full overflow-hidden ring-2 ring-purple-200 shrink-0">
            <Image
              src="/apurba.jpg"
              alt="Profile"
              fill
              className="object-cover"
              priority
            />
          </div>

          <motion.a
            href="https://www.linkedin.com/in/apurbahasanj/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors duration-200 text-xs sm:text-sm md:text-base font-medium whitespace-nowrap">
            <svg
              className="w-4 h-4 sm:w-4 sm:h-4 md:w-5 md:h-5 shrink-0"
              fill="currentColor"
              viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            <span>LinkedIn</span>
          </motion.a>
        </div>
      </motion.header>

      {/* Main Content */}
      <div
        ref={containerRef}
        className="flex-1 w-full flex items-center justify-center px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl w-full">
          {/* Decorative Top */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-6 sm:mb-8 md:mb-10">
            <div className="text-4xl sm:text-5xl md:text-6xl">💗</div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            className="font-playfair text-3xl sm:text-4xl md:text-6xl lg:text-7xl mb-4 sm:mb-6 md:mb-8 text-gray-900 leading-tight text-balance"
            animate={{ opacity: [0.9, 1, 0.9] }}
            transition={{ repeat: Infinity, duration: 3.5 }}>
            Will you be mine forever?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-sm sm:text-base md:text-lg text-gray-500 mb-8 sm:mb-10 md:mb-12 font-light">
            Make a choice that changes everything ✨
          </motion.p>

          {/* Button Container - Constrained */}
          <div className="relative w-full flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-8 justify-center items-stretch sm:items-center mx-auto max-w-2xl">
            {/* Yes Button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleYesClick}
              className="flex-1 sm:flex-initial px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-5 bg-linear-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-base sm:text-lg md:text-xl font-semibold rounded-full transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl">
              💚 Yes!
            </motion.button>

            {/* No Button - Constrained Movement */}
            <button
              ref={noButtonRef}
              onClick={handleNoClick}
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
              className={`px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-5 text-white text-base sm:text-lg md:text-xl font-semibold rounded-full transition-all duration-200 shadow-lg hover:shadow-xl bg-linear-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 cursor-pointer ${
                isRunaway ? "fixed z-50" : "relative sm:flex-initial flex-1"
              }`}
              style={
                isRunaway
                  ? {
                      position: "fixed",
                      left: `${Math.min(Math.max(0, buttonPosition.x), window.innerWidth - 140)}px`,
                      top: `${Math.min(Math.max(0, buttonPosition.y), window.innerHeight - 50)}px`,
                      transform: "none",
                    }
                  : {}
              }>
              {noTexts[clickCount]}
            </button>
          </div>

          {/* Hint Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: clickCount > 0 ? 1 : 0.4 }}
            transition={{ duration: 0.5 }}
            className="mt-8 sm:mt-10 md:mt-12 text-xs sm:text-sm text-gray-400 tracking-widest uppercase">
            {clickCount === 0
              ? "👇 Choose wisely"
              : clickCount >= 3
                ? "🏃 Good luck catching that button!"
                : "💭 Try again..."}
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="w-full px-4 sm:px-6 md:px-8 py-4 sm:py-6 border-t border-gray-200/50 backdrop-blur-sm bg-white/50 text-center">
        <p className="text-xs sm:text-sm text-gray-500">
          Developed by{" "}
          <span className="font-playfair text-gray-700 font-semibold">
            Apurba Hassan J
          </span>
        </p>
      </motion.footer>
    </div>
  );
}
