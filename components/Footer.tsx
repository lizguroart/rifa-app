export default function Footer() {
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

      {/* Fecha */}

      <div className="text-center">

        <h2 className="text-3xl font-black text-pink-500">
          ✨ Sorteo Oficial ✨
        </h2>

        <p className="mt-4 text-lg">
          📅 Pendiente por definir
        </p>

      </div>

      {/* Reglas */}

      <div className="mt-10 space-y-4">

        <Rule>
          🎟️ Cada número tiene un valor de
          <strong> $20.000</strong>
        </Rule>

        <Rule>
          🥇 El primer ganador se define con las
          últimas 2 cifras de la
          <strong> Lotería de Bogotá</strong>
        </Rule>

        <Rule>
          🥈 El segundo ganador se define con las
          últimas 2 cifras de la
          <strong> Lotería del Huila</strong>
        </Rule>

        <Rule>
          💸 Pagos disponibles por
          <strong> Nequi y Bre-B</strong>
        </Rule>

        <Rule>
          📲 Después del pago envía comprobante
          al WhatsApp
          <strong> 317 636 0046</strong>
        </Rule>

        <Rule>
          🔄 Si el número ganador no fue pagado,
          se realizará nuevamente el sorteo
        </Rule>

      </div>

      {/* Mensaje */}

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

       <div
          className="
             mt-8
            text-center
            text-sm
            text-gray-400
            space-y-2
          "
        >
        <p>
          Diseñado y desarrollado por Diana Gutierrez ✨
        </p>
        <a
          href="https://instagram.com/lizguroart"
          target="_blank"
          className="
            block
            hover:text-pink-500
            transition
          "
        >
          @lizguroart
  </a>
      </div>

    </footer>
  );
}

function Rule({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="
        bg-pink-50
        rounded-2xl
        p-4
        text-gray-700
      "
    >
      {children}
    </div>
  );
}