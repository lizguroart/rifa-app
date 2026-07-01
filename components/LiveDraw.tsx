"use client";
import { RaffleNumber } from "../types/raffle";
type Draw = {
  id: number;
  title: string;
  draw_date: string;
  youtube_url: string | null;
  official_number: string |null;
};

type Props = {
  draw: Draw;
  numbers: RaffleNumber[];
};

export default function LiveDraw({
  draw,
  numbers,
}: Props) {

  const winnerNumber =
    draw.official_number
      ? draw.official_number.slice(-2)
      : null;

  const winner =
    winnerNumber
      ? numbers.find(
          n => n.number === winnerNumber
        )
      : null;
const isYoutube =
  draw.youtube_url?.includes("youtube.com") ||
  draw.youtube_url?.includes("youtu.be");

const videoId =
  isYoutube && draw.youtube_url
    ? draw.youtube_url.includes("watch?v=")
      ? draw.youtube_url.split("watch?v=")[1].split("&")[0]
      : draw.youtube_url.includes("youtu.be/")
      ? draw.youtube_url.split("youtu.be/")[1]
      : null
    : null;

  const drawStatus =
  draw.official_number
    ? "finished"
    : draw.youtube_url
    ? "live"
    : "pending";
  

  return (

    <div className="bg-white rounded-3xl shadow-xl p-6 mb-8 border border-pink-100">

      <h2 className="text-2xl font-bold text-pink-500 mb-6">
        {draw.title}
         {draw.id === 1 && " 🥈 Segundo Premio - Lotería del Huila"}
        {draw.id === 2 && " 🥇 Primer Premio - Lotería de Bogotá"}
      </h2>

      <div className="mt-3 mb-6 flex justify-center">
        {drawStatus === "pending" && (
            <span className="px-4 py-2 rounded-full bg-yellow-100 text-yellow-700 font-semibold">
            ⏳ Próximamente
            </span>
        )}

        {drawStatus === "live" && (
            <span className="px-4 py-2 rounded-full bg-red-100 text-red-600 font-semibold animate-pulse">
            🔴 En vivo
            </span>
        )}

        {drawStatus === "finished" && (
            <span className="px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold">
            ✅ Finalizado
            </span>
        )}
        </div>

      {draw.youtube_url && (
        <>
            {isYoutube && videoId ? (
            <div className="aspect-video mb-6">
                <iframe
                className="w-full h-full rounded-2xl"
                src={`https://www.youtube.com/embed/${videoId}`}
                title={draw.title}
                allowFullScreen
                />
            </div>
            ) : (
            <div className="mb-6 text-center">
                <a
                href={draw.youtube_url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                    inline-flex
                    items-center
                    justify-center
                    px-6
                    py-3
                    rounded-2xl
                    bg-pink-500
                    text-white
                    font-bold
                    hover:bg-pink-600
                    transition
                "
                >
                📺 Ver transmisión en vivo
                </a>
            </div>
            )}
        </>
        )}
    {draw.official_number && (

      <div className="grid md:grid-cols-3 gap-4">

        <InfoCard
          title="Número oficial"
          value={draw.official_number ?? "--"}
        />

        <InfoCard
          title="Número ganador"
          value={winnerNumber ?? "--"}
        />

        <InfoCard
          title="Ganador"
          value={winner?.owner ?? "Pendiente"}
        />

      </div>

      )}

    </div>

  );

}

function InfoCard({
  title,
  value,
}:{
  title:string;
  value:string;
}){

  return(

    <div className="bg-pink-50 rounded-2xl p-5 text-center">

      <p className="text-gray-500">
        {title}
      </p>

      <h3 className="text-2xl font-bold text-pink-500 mt-2">
        {value}
      </h3>

    </div>

  );

}