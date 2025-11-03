const games = [
  {
    title: "Slots Online",
    icon: "🎰",
    description: "Las tragamonedas son los juegos más populares en los casinos online. Ofrecen una enorme variedad de temáticas, desde aventuras egipcias hasta mundos futuristas. Con funciones especiales como giros gratis, multiplicadores y botes progresivos, cada slot ofrece una experiencia única de entretenimiento."
  },
  {
    title: "Casino en Vivo",
    icon: "🎲",
    description: "Experimenta la emoción de un casino real desde tu casa. Los dealers profesionales transmiten en vivo juegos como blackjack, ruleta y baccarat. Interactúa en tiempo real, disfruta de múltiples ángulos de cámara y siente la autenticidad de un casino físico con la comodidad de jugar online."
  },
  {
    title: "Ruleta",
    icon: "🎯",
    description: "La ruleta es un clásico atemporal del casino. Elige entre ruleta europea, americana o francesa, cada una con sus propias reglas y ventajas. Coloca tus apuestas en números, colores, pares o impares, y observa cómo la bola decide tu suerte en cada giro emocionante."
  },
  {
    title: "Blackjack",
    icon: "🃏",
    description: "El blackjack combina habilidad y suerte de forma perfecta. El objetivo es simple: acercarse a 21 sin pasarse. Pero la estrategia es profunda, con decisiones de pedir carta, plantarse, dividir o doblar. Es el juego de cartas favorito de millones de jugadores en todo el mundo."
  },
  {
    title: "Poker",
    icon: "♠️",
    description: "El poker es un juego de estrategia y psicología. Desde Texas Hold'em hasta Omaha, cada variante ofrece desafíos únicos. Participa en torneos masivos o juegos rápidos, desarrolla tu estrategia y compite contra jugadores de todo el mundo en este emocionante juego de cartas."
  },
  {
    title: "Baccarat",
    icon: "💎",
    description: "El baccarat es conocido como el juego de los altos apostadores. Con reglas simples pero elegantes, apuesta a la banca, al jugador o al empate. Este juego clásico de casino combina azar y tradición, ofreciendo una experiencia sofisticada y emocionante."
  },
  {
    title: "Apuestas Deportivas",
    icon: "⚽",
    description: "Apuesta en tus deportes favoritos: fútbol, baloncesto, tenis y más. Disfruta de apuestas en vivo mientras sigues los partidos en tiempo real. Con cuotas competitivas y una amplia variedad de mercados, vive la emoción del deporte como nunca antes."
  },
  {
    title: "Juegos de Mesa",
    icon: "🎲",
    description: "Explora una variedad de juegos de mesa clásicos como craps, sic bo y más. Cada juego ofrece reglas únicas y estrategias diferentes. Perfectos para jugadores que buscan algo más allá de los juegos tradicionales, con múltiples opciones de apuesta y gran entretenimiento."
  }
];

const GamesInfo = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Tipos de Juegos de Casino
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Descubre la amplia variedad de opciones de entretenimiento disponibles
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {games.map((game) => (
            <div 
              key={game.title}
              className="group relative overflow-hidden rounded-xl border bg-card p-8 transition-all hover:border-primary hover:shadow-lg"
            >
              <div className="absolute right-8 top-8 text-6xl opacity-10 transition-all group-hover:scale-110 group-hover:opacity-20">
                {game.icon}
              </div>
              
              <div className="relative">
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-4xl">{game.icon}</span>
                  <h3 className="text-2xl font-bold">{game.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {game.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GamesInfo;
