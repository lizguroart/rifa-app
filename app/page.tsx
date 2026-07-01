"use client";
import {  useEffect,useState } from "react";
import Header from "../components/Header";
import NumberGrid from "../components/NumberGrid"
import Footer from "../components/Footer";
import { supabase } from "../lib/supabase";
import { RaffleNumber } from "../types/raffle";
import LiveDraw from "@/components/LiveDraw";

type DrawStatus = "before" | "live" | "done";

type Draw = {
  id: number;
  title: string;
  draw_date: string;
  youtube_url: string | null;
  official_number: string | null;
};

export default function Home() {
  const [numbers, setNumbers] = useState<RaffleNumber[]>([]);
  const [draws, setDraws] = useState<Draw[]>([]);

  const fetchNumbers = async () => {
    const { data, error } = await supabase
      .from("raffle_numbers")
      .select("*")
      .order("number", { ascending: true });

    if (error) {
      console.error(error);
      return;
    }

    setNumbers((data ?? []) as RaffleNumber[]);
  };

  const fetchDraws = async () => {
    const { data, error } = await supabase
      .from("raffle_draws")
      .select("*")
      .order("id");

      console.log(data)

    if (error) {
      console.error(error);
      return;
    }

    setDraws(data || []);
  };

  useEffect(() => {
    void Promise.all([
      fetchNumbers(),
      fetchDraws(),
    ]);
  }, []);

  const hasLiveDraw = draws.some(
  (draw) =>
    !!draw.youtube_url &&
    !draw.official_number
);

const hasFinishedDraw = draws.some(
  (draw) => !!draw.official_number
);

const drawStatus: DrawStatus = hasLiveDraw
  ? "live"
  : hasFinishedDraw
  ? "done"
  : "before";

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

        {draws.map((draw) => (
          <LiveDraw
            key={draw.id}
            draw={draw}
            numbers={numbers}
          />
        ))}

        <NumberGrid
        numbers={numbers}
        draws={draws}
        refreshNumbers={fetchNumbers}
        refreshDraws={fetchDraws}
      />

        <Footer 
        draws={draws} 
        />

      </div>

    </main>
  );
}