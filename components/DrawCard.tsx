"use client";
import { useState } from "react";

type Draw = {
  id: number;
  title: string;
  draw_date: string;
  youtube_url: string | null;
  official_number: string | null;
};

type NumberItem = {
  number: string;
  owner?: string;
};

type Props = {
  draw: Draw;
  numbers: NumberItem[];
  onSave: (draw: Draw) => void;
};

export default function DrawCard({
  draw,
  numbers,
  onSave,
}: Props) {

    const [youtubeUrl, setYoutubeUrl] = useState(draw.youtube_url ?? "");
    const [officialNumber, setOfficialNumber] = useState(draw.official_number ?? "");

  const winner =
  officialNumber
    ? numbers.find(
        (n) => n.number === officialNumber.slice(-2)
      )
    : null;

  return (

    <div className="bg-white rounded-3xl shadow-xl p-6 border border-pink-100">

      <h3 className="text-xl font-bold mb-4">
        {draw.title}
        {draw.id === 1 && " 🥈 Segundo Premio - Lotería del Huila"}
        {draw.id === 2 && " 🥇 Primer Premio - Lotería de Bogotá"}
        </h3>

      <input
        type="text"
        placeholder="URL de Youtube"
        value={youtubeUrl}
        onChange={(e) => setYoutubeUrl(e.target.value)}
        className="w-full border rounded-xl p-3 mb-4"
      />

      <input
        type="text"
        placeholder="Número oficial"
         value={officialNumber}
        onChange={(e) => setOfficialNumber(e.target.value)}
        className="w-full border rounded-xl p-3 mb-4"
      />

      <div className="bg-pink-50 rounded-xl p-4 mb-4">

        <p>

          <strong>Últimos dos dígitos:</strong>

          {officialNumber
            ? officialNumber.slice(-2)
            : "--"}

        </p>

        <p className="mt-2">

          <strong>Ganador:</strong>

          {winner?.owner || "Pendiente"}

        </p>

      </div>

      <button
         onClick={() =>
            onSave({
            ...draw,
            youtube_url: youtubeUrl,
            official_number: officialNumber,
            })
        }
         className="
            bg-pink-500
            hover:bg-pink-600
            text-white
            px-6
            py-3
            rounded-xl
            font-bold
            transition
        "
        >
        
        Guardar cambios
      </button>

    </div>

  );

}