"use client";

import { useEffect, useState } from "react";
import { Gift, LogOut, } from "lucide-react";
import { supabase } from "../lib/supabase";
import { Session,} from "@supabase/supabase-js";
import DrawCard from "./DrawCard";

import {
  NumberStatus,
  RaffleNumber,
} from "../types/raffle";

const whatsappNumber = "573176360046";

type Draw = {
  id: number;
  title: string;
  draw_date: string;
  youtube_url: string | null;
  official_number: string | null;
};

type Props = {
  numbers: RaffleNumber[];
  draws: Draw[];
  refreshNumbers: () => Promise<void>;
  refreshDraws: () => Promise<void>;
};

export default function NumberGrid({
  numbers = [],
  draws = [],
  refreshNumbers,
  refreshDraws,
}: Props) {

  const [adminMode, setAdminMode] = useState(false);
  const [selectedNumber, setSelectedNumber] = useState<string | null>(null);
  const [ownerName, setOwnerName] =  useState("");
  const [showAdminModal, setShowAdminModal] =  useState(false);
  const [session, setSession] =  useState<Session | null>(null);
const [email, setEmail] =  useState("");
const [loginPassword, setLoginPassword] =  useState("");
const [visibleOwner, setVisibleOwner] = useState<string | null>(null);

  // Crear números iniciales

 
 useEffect(() => {

  supabase.auth
    .getSession()
    .then(({ data }) => {

      setSession(data.session);

    });

  const {
    data: listener,
  } = supabase.auth.onAuthStateChange(
    (_event, session) => {

      setSession(session);

    }
  );

  return () => {
    listener.subscription.unsubscribe();
  };

}, []);

  // Cambiar estado

const updateStatus = async (
  number: string,
  status: NumberStatus,
  owner?: string
) => {
  const { error } = await supabase
    .from("raffle_numbers")
    .update({
      status,
      owner: status === "available" ? "" : owner || "",
    })
    .eq("number", number);

  if (error) {
    console.error(error);
    return;
  }

  await refreshNumbers();
};

const saveDraw = async (draw: Draw) => {
  const { error } = await supabase
    .from("raffle_draws")
    .update({
      youtube_url: draw.youtube_url,
      official_number: draw.official_number,
    })
    .eq("id", draw.id);

  if (error) {
    alert("Error al guardar");
    return;
  }

  await refreshDraws();
  console.log("Draws actualizados");

  alert("Sorteo actualizado");
};

  // WhatsApp

  const handleClick = (
    number: string,
    status: NumberStatus
  ) => {

    if (adminMode) return;

    if (status !== "available") return;

    const message =
      `Hola 💕 quiero separar el número ${number}`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  // Stats

  const paidCount =
    numbers.filter(
      (n) => n.status === "paid"
    ).length;

  const reservedCount =
    numbers.filter(
      (n) => n.status === "reserved"
    ).length;

  const unavailableCount =
    paidCount + reservedCount;

  const availableCount =
    100 - unavailableCount;

  const progress =
    unavailableCount;

  if (numbers.length === 0) {

  return (

    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
      "
    >

      <div className="text-center">

        <div
          className="
            w-16
            h-16
            border-4
            border-pink-200
            border-t-pink-500
            rounded-full
            animate-spin
            mx-auto
          "
        />

        <p className="mt-4 text-pink-500 font-bold">
          Cargando rifa ✨
        </p>

      </div>

    </div>

  );

}

  return (
    <div>
      
      {/* Stats */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

        <StatCard
          title="Disponibles"
          value={availableCount}
          color="bg-pink-200"
        />

        <StatCard
          title="Separados"
          value={reservedCount}
          color="bg-yellow-200"
        />

        <StatCard
          title="Pagados"
          value={paidCount}
          color="bg-purple-300"
        />

        <StatCard
          title="Vendidos"
          value={`${progress}%`}
          color="bg-pink-400 text-white"
        />

      </div>

      {/* Progress */}

      <div className="w-full bg-pink-100 h-5 rounded-full mb-10 overflow-hidden">

        <div
          className="
            bg-gradient-to-r
            from-pink-400
            to-purple-400
            h-full
            transition-all
            duration-500
          "
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

      {/* Legend */}

      <div className="flex gap-4 justify-center mb-6 flex-wrap">

        <Legend
          color="bg-pink-300"
          text="Disponible"
        />

        <Legend
          color="bg-yellow-300"
          text="Separado"
        />

        <Legend
          color="bg-purple-400"
          text="Pagado"
        />

      </div>

      <p className="text-center text-pink-500 font-medium mb-4">
      💬 Al tocar un número disponible, se abrirá WhatsApp automáticamente para que lo puedas separar
      </p>
      

      {/* Grid */}

      <div className="grid grid-cols-5 md:grid-cols-10 gap-3">

        {numbers.map((item) => (

          <div
            key={item.number}
            className="relative"
          >

            <button
  onClick={() => {

    if (adminMode && session) {
      setSelectedNumber(item.number);
      setOwnerName(item.owner || "");
      return;
    }
    // 👇 si no es admin, y el número no está disponible
    if (item.status !== "available") {
      setVisibleOwner((prev) =>
        prev === item.number ? null : item.number
      );
      return;
      }
  
    handleClick(
      item.number,
      item.status
    );

  }}

  className={`
    w-full

    ${
      item.status === "available"
        ? "bg-pink-300"
        : item.status === "reserved"
        ? "bg-yellow-300"
        : "bg-purple-400 text-white"
    }

    transition-all
    duration-300
    rounded-2xl
    h-16
    font-bold
    text-xl
    shadow-lg
    backdrop-blur-md
  `}
>

  <div className="relative group">

    <span>
      {item.number}
    </span>

    {item.owner && visibleOwner === item.number && (

      <div
        className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-full
          mb-2
          bg-white/90
          backdrop-blur-xl
          text-pink-500
          border
          border-pink-100
          text-xs
          px-3
          py-2
          rounded-xl
          whitespace-nowrap
          shadow-xl
          z-50
        "
      >

        ✨ {item.owner}

      </div>

    )}

  </div>

</button>

            {/* Admin Controls */}

           {adminMode && selectedNumber === item.number && (

              <div
                className="
                    absolute
                    left-1/2
                    -translate-x-1/2
                    top-1/2
                    -translate-y-1/2
                    bg-white
                    rounded-3xl
                    shadow-2xl
                    p-3
                    z-50
                    w-40
                    border
                    border-pink-100
                    animate-in
"
              >
                <input
                  type="text"
                  placeholder="Nombre"
                  value={ownerName}
                  onChange={(e) =>
                    setOwnerName(e.target.value)
                  }

                  className="
                    border
                    border-pink-200
                    rounded-xl
                    p-2
                    text-sm
                    outline-none
                  "
                />

                <div className="flex flex-col gap-2">

                <button
                    onClick={async () => {

                        await updateStatus(
                            item.number,
                            "available",
                            ownerName
                        );

                        setSelectedNumber(null);
                        setOwnerName("");
                    }}

                    className="
                    bg-pink-300
                    rounded-lg
                    p-2
                    text-sm
                    font-bold
                    "
                >
                    Disponible
                </button>

                <button
                onClick={async () => {

                      await updateStatus(
                          item.number,
                          "reserved",
                          ownerName
                      );

                      setSelectedNumber(null);
                      setOwnerName("");
                  }}
                    
                    className="
                    bg-yellow-300
                    rounded-lg
                    p-2
                    text-sm
                    font-bold
                    "
                >
                    Separado
                </button>

                <button
                 onClick={async () => {

                      await updateStatus(
                          item.number,
                          "paid",
                          ownerName
                      );

                      setSelectedNumber(null);
                      setOwnerName("");
                  }}
                    
                    className="
                    bg-purple-400
                    text-white
                    rounded-lg
                    p-2
                    text-sm
                    font-bold
                    "
                >
                    Pagado
                </button>

</div>

              </div>

            )}

          </div>

        ))}

      </div>

    {/* Floating Admin Button */}

        <div
        className="
            fixed
            bottom-6
            right-6
            z-50
        "
        >

        <button
            onClick={async () => {

              if (adminMode) {
                await supabase.auth.signOut();
  
                setSession(null);
                setAdminMode(false);
                return;
              }

              setShowAdminModal(true);

            }}

            className="
            w-16
            h-16
            rounded-full
            bg-gradient-to-r
            from-pink-400
            to-purple-400
            text-white
            text-2xl
            shadow-2xl
            hover:scale-110
            transition-all
            duration-300

            flex
            items-center
            justify-center
            "
        >
           {adminMode ? (
              <LogOut size={30} />
          ) : (
            <Gift size={30} />
          )}
        </button>

        </div>
        {/* Admin Modal */}

        {showAdminModal && (

        <div
            className="
            fixed
            inset-0
            bg-black/40
            backdrop-blur-sm
            flex
            items-center
            justify-center
            z-[100]
            p-6
            "
        >

            <div
            className="
                bg-white/80
                backdrop-blur-2xl
                rounded-[2rem]
                p-8
                shadow-2xl
                w-full
                max-w-sm
                border
                border-pink-100
            "
            >

            <div className="text-center">

                <h2
                className="
                    text-3xl
                    font-black
                    text-pink-500
                "
                >
                ✨ Admin ✨
                </h2>

                <p className="mt-2 text-gray-500">
                Ingresa la contraseña
                </p>

            </div>

            <input
              type="email"
              placeholder="Correo"

              value={email}

              onChange={(e) =>
                setEmail(e.target.value)
              }

              className="
                w-full
                mt-4
                border
                border-pink-200
                rounded-2xl
                px-4
                py-4
                outline-none
                bg-white
              "
            />

            <input
                type="password"
                placeholder="Password"
                value={loginPassword}
                onChange={(e) =>
                  setLoginPassword(e.target.value)
                }

                className="
                w-full
                mt-6
                border
                border-pink-200
                rounded-2xl
                px-4
                py-4
                outline-none
                bg-white
                "
            />

            <div className="flex gap-3 mt-6">

                <button
                onClick={() =>
                    setShowAdminModal(false)
                }

                className="
                    flex-1
                    bg-gray-200
                    rounded-2xl
                    py-4
                    font-bold
                "
                >
                Cancelar
                </button>

                <button
                onClick={async () => {

                  const { error } =
                    await supabase.auth.signInWithPassword({

                      email,
                      password: loginPassword,

                    });

                  if (error) {
                    alert("Credenciales incorrectas 😭");
                    return;
                  }

                  setAdminMode(true);

                  setShowAdminModal(false);

                }}

                className="
                    flex-1
                    bg-gradient-to-r
                    from-pink-400
                    to-purple-400
                    text-white
                    rounded-2xl
                    py-4
                    font-bold
                "
                >
                Entrar ✨
                </button>

            </div>

            </div>

        </div>

        )}

        {adminMode && (
  <div className="mt-10 space-y-6">

    <h2 className="text-3xl font-bold text-pink-500">
      Configuración de sorteos
    </h2>

    {draws.map((draw) => (
  
  <DrawCard
    key={draw.id}
    draw={draw}
    numbers={numbers}
    onSave={saveDraw}
  />
))}

  </div>
)}

    </div>
  );
}

function Legend({
  color,
  text,
}: {
  color: string;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2">

      <div
        className={`w-5 h-5 rounded-full ${color}`}
      />

      <span>{text}</span>

    </div>
  );
}

function StatCard({
  title,
  value,
  color,
}: {
  title: string;
  value: string | number;
  color: string;
}) {
  return (
    <div
      className={`
        ${color}
        rounded-3xl
        p-4
        shadow
        text-center
      `}
    >

      <p className="text-sm opacity-70">
        {title}
      </p>

      <h3 className="text-3xl font-bold mt-2">
        {value}
      </h3>

    </div>
  );
}