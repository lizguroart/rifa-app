import Image from "next/image";

export default function Header() {
  return (
    <div
      className="
       bg-white/70
        float-animation
        backdrop-blur-xl
        rounded-[2rem]
        shadow-xl
        p-8
        border
        border-pink-100
      "
    >

      {/* Título */}

      <div className="text-center">

        <h1
          className="
            text-5xl
            font-black
            text-pink-500
          "
        >
          🎀 Rifa Solidaria
        </h1>

        <p className="mt-3 text-gray-500 text-lg">
          Solo 100 oportunidades ✨
        </p>

      </div>

      {/* Premios */}

      <div className="grid md:grid-cols-2 gap-5 mt-10">

        <PrizeCard
          emoji="🥇"
          title="Primer Premio"
          amount="$500.000"
          subtitle="Lotería de Bogotá"
          bg="bg-pink-100"
        />

        <PrizeCard
          emoji="🥈"
          title="Segundo Premio"
          amount="$200.000"
          subtitle="Lotería del Huila"
          bg="bg-purple-100"
        />

      </div>

      {/* Info */}

      <div className="grid md:grid-cols-3 gap-4 mt-8">

        <InfoCard
          title="🎟️ Valor"
          value="$20.000"
        />

        <InfoCard
          title="📲 WhatsApp"
          value="317 636 0046"
        />

        <InfoCard
          title="💸 Pagos"
          
          value="317 636 00 46"
        >
           <Image src="/medios.png" width={150} height={50} alt="nequi" />
        </InfoCard>

      </div>

    </div>
  );
}

function PrizeCard({
  emoji,
  title,
  amount,
  subtitle,
  bg,
}: {
  emoji: string;
  title: string;
  amount: string;
  subtitle: string;
  bg: string;
}) {
  return (
    <div
      className={`
        ${bg}
        rounded-3xl
        p-6
      `}
    >
      <p className="text-4xl">
        {emoji}
      </p>

      <h2 className="text-xl font-bold mt-3">
        {title}
      </h2>

      <p className="text-4xl font-black mt-2">
        {amount}
      </p>

      <p className="opacity-70 mt-2">
        {subtitle}
      </p>
    </div>
  );
}
function InfoCard({
  title,
  value,
  children,
}: {
  title: string;
  value: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="bg-pink-50 rounded-2xl p-4 text-center">
      <p className="text-sm opacity-60">{title}</p>
      
        {children && (
        <div className="flex justify-center mb-2">
          {children}
        </div>
      )}
        <p className="font-bold mt-2">{value}</p>
     
      
    </div>
  );
}