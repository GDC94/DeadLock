import "./studio.css";

import Accordion from "@/components/Accordion/Accordion";
import AnimeText from "@/components/AnimeText/AnimeText";
import Footer from "@/components/Footer/Footer";
import Spiral from "@/components/Spiral/Spiral";
import Team from "@/components/Team/Team";

// intro copy for scroll-driven word reveal
const PARAGRAPHS = [
  "Deadlock Studios es un estudio de juegos guiado por el diseño que opera al borde del confort. Creamos experiencias para quienes quieren ser perturbados, desafiados y retenidos por mundos que se sienten más reales de lo que deberían.",
  "Trabajamos en la intersección entre el diseño de sistemas y la tensión psicológica. Cada proyecto se publica solo cuando el jugador se siente observado desde el primer fotograma y no logra quitárselo de encima después del último.",
];

const KEYWORDS = [];
const KEYWORD_COLORS = {};

// spiral gallery image paths
const SPIRAL_IMAGES = Array.from(
  { length: 19 },
  (_, i) => `/spiral/spiral-${i + 1}.jpg`,
);

// studio page — spiral hero, manifesto text, pillars, team, footer
const Studio = () => {
  return (
    <>
      <Spiral
        images={SPIRAL_IMAGES}
        heading="Existimos en el espacio donde el control se quiebra y algo más toma el mando"
      />

      <AnimeText
        paragraphs={PARAGRAPHS}
        keywords={KEYWORDS}
        keywordColors={KEYWORD_COLORS}
        highlightBg="60, 60, 60"
        pinDuration={4}
      />

      <Accordion />

      <Team />

      <Footer />
    </>
  );
};

export default Studio;
