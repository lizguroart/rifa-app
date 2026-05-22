"use client";
import { useState } from "react";
import Header from "../components/Header";
import NumberGrid from "../components/NumberGrid"
import Footer from "../components/Footer";

type DrawStatus = "before" | "live" | "done";

export default function Home() {
  const [drawStatus, setDrawStatus] = useState<DrawStatus>("before");
  return (
    <main
      className="
        min-h-screen
        relative
        overflow-hidden
        bg-gradient-to-b
        from-pink-50
        via-rose-50
        to-purple-50
        p-6
      "
    >

      {/* Glow 1 */}

      <div
        className="
          absolute
          top-0
          left-0
          w-[400px]
          h-[400px]
          bg-pink-300/30
          rounded-full
          blur-3xl
        "
      />

      {/* Glow 2 */}

      <div
        className="
          absolute
          bottom-0
          right-0
          w-[400px]
          h-[400px]
          bg-purple-300/30
          rounded-full
          blur-3xl
        "
      />

      {/* Glow 3 */}

      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[300px]
          h-[300px]
          bg-rose-200/20
          rounded-full
          blur-3xl
        "
      />

      {/* Content */}

      <div
        className="
          relative
          z-10
          max-w-6xl
          mx-auto
          space-y-10
        "
      >

        <Header />

        <NumberGrid />

        <Footer drawStatus={drawStatus} />

      </div>

    </main>
  );
}