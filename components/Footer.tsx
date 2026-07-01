import { useState } from "react";
import { ChevronDown } from "lucide-react";

type Draw = {
  id: number;
  title: string;
  draw_date: string;
  youtube_url: string | null;
  official_number: string | null;
};

type Props = {
  draws: Draw[];
};



export default function Footer({
  draws,
}: Props) {

 const currentDraw =
  draws.find((draw) => draw.youtube_url && !draw.official_number);

const finishedDraw =
  draws.find((draw) => draw.official_number);

const drawStatus =
  currentDraw
    ? "live"
    : finishedDraw
    ? "done"
    : "before";
  
  return (
    <footer
      className="
        bg-white/70
        backdrop-blur-xl
        rounded-[2rem]
        shadow-xl
        p-8
        border
        border-pink-100
      "
    >
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-black text-pink-500">
          ✨ Sorteo Oficial ✨
        </h2>

        <p className="mt-4 text-lg">
          <strong>📅 1er Sorteo:</strong> Segundo premio<strong  className=" text-pink-500"> 30 de Junio 2026</strong>
        </p>
        <p className="mt-4 text-lg">
           <strong>📅 2do Sorteo:</strong> Primer premio <strong className=" text-pink-500"> 02 de Julio 2026</strong>
        </p>
      </div>

      {/* Rules */}
      <div className="mt-10 space-y-3">
        <Rule title="🎟️ Valor del número">
          Cada número tiene un valor de <strong>$20.000</strong>.
        </Rule>

        <Rule title="🥇 Primer premio">
          Se define con las últimas 2 cifras del Premio Mayor de la{" "}
          <strong> Lotería de Bogotá</strong>.
        </Rule>

        <Rule title="🥈 Segundo premio">
          Se define con las últimas 2 cifras del Premio Mayor de la{" "}
          <strong> Lotería del Huila</strong>.
        </Rule>

        <Rule title="💸 Métodos de pago">
          Pagos disponibles por <strong>Nequi y Bre-B</strong>.
        </Rule>

        <Rule title="📲 Confirmación de pago">
          Después del pago envía el comprobante al WhatsApp{" "}
          <strong>317 636 0046</strong>.
        </Rule>

        <Rule title="🔄 Condición de número ganador">
          Si el número ganador no ha sido pagado previamente, no será válido como ganador.
          En ese caso el premio no se entregará y el sorteo no se repetirá.
        </Rule>

        <Rule title="📺 Transmisión del sorteo">
          El sorteo se realizará en vivo mediante la transmisión oficial de la lotería, 
          la cual será compartida previamente para que todos los participantes puedan verla en tiempo real y con total transparencia.
        </Rule>
      </div>

      <div className="mt-10">
  {drawStatus === "before" && (
    <div className="bg-pink-50 rounded-3xl p-6 text-center">
      <h3 className="text-pink-500 font-bold">
        🎟️ Sorteo en preparación
      </h3>

      <p className="text-sm text-gray-700 mt-2">
        La transmisión estará disponible el día del sorteo.
      </p>
    </div>
  )}

  {drawStatus === "live" && (
    <div className="bg-red-50 rounded-3xl p-6 text-center border border-red-200">
      <h3 className="text-red-500 font-bold animate-pulse">
        🔴 EN VIVO
      </h3>

      <a
        href={currentDraw?.youtube_url ?? "#"}
        target="_blank"
        className="
          inline-block
          mt-4
          bg-red-500
          text-white
          px-5
          py-3
          rounded-2xl
          font-bold
        "
      >
        Ver transmisión
      </a>
    </div>
  )}

  {drawStatus === "done" && (
    <div className="bg-green-50 rounded-3xl p-6 text-center">
      <h3 className="text-green-600 font-bold">
        🏁 Sorteo finalizado
      </h3>

      <a
        href={currentDraw?.youtube_url ?? "#"}
        target="_blank"
        className="
          inline-block
          mt-4
          bg-green-500
          text-white
          px-5
          py-3
          rounded-2xl
          font-bold
        "
      >
        Ver grabación
      </a>
    </div>
  )}
</div>

      {/* Message */}
      <div
        className="
          mt-10
          bg-pink-50
          rounded-3xl
          p-6
          text-center
        "
      >
        <p className="text-lg text-gray-700">
          Gracias infinitas por apoyar este sueño 🥹💕
        </p>
      </div>

      {/* Credits */}
      <div
        className="
          mt-8
          text-center
          text-sm
          text-gray-400
          space-y-2
        "
      >
        <p>Diseñado y desarrollado por Diana Gutierrez ✨</p>

        <a
          href="https://instagram.com/lizguroart"
          target="_blank"
          className="block hover:text-pink-500 transition"
        >
          @lizguroart
        </a>
      </div>
    </footer>
  );
}

function Rule({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="
        bg-pink-50
        rounded-2xl
        overflow-hidden
        border
        border-pink-100
      "
    >
      <button
        onClick={() => setOpen(!open)}
        className="
          w-full
          flex
          items-center
          justify-between
          p-4
          text-left
          font-medium
          text-gray-700
        "
      >
        <span>{title}</span>

        <ChevronDown
          className={`transition-transform ${
            open ? "rotate-180" : ""
          }`}
          size={18}
        />
      </button>

      {open && (
        <div className="px-4 pb-4 text-sm text-gray-600">
          {children}
        </div>
      )}
    </div>
  );
}