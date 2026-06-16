"use client";

import "./home.css";

import BlindingLight from "@/components/BlindingLight/BlindingLight";
import Copy from "@/components/Copy/Copy";
import FeaturedProjects from "@/components/FeaturedProjects/FeaturedProjects";
import Fluorescent from "@/components/Fluorescent/Fluorescent";
import Footer from "@/components/Footer/Footer";
import Preloader, { isInitialLoad } from "@/components/Preloader/Preloader";
import Team from "@/components/Team/Team";

// home page — hero, manifesto, featured work, team, footer
export default function Home() {
  return (
    <>
      <Preloader />

      <section className="hero">
        <Fluorescent />

        <div className="hero-content">
          <Copy animateOnScroll={false} delay={isInitialLoad ? 4.85 : 0.75}>
            <div className="container">
              <p>Mundos Sin Salida</p>
              <p>Juegos Sin Piedad</p>
            </div>
          </Copy>
        </div>

        <div className="hero-footer">
          <div className="container">
            <Copy animateOnScroll={false} delay={isInitialLoad ? 4.85 : 0.75}>
              <p>
                Deadlock Studios crea juegos que difuminan la línea entre la
                tensión y la obsesión, un sistema a la vez.
              </p>
            </Copy>
          </div>
        </div>

        <div className="hero-logo">
          <img src="/logo-type.png" alt="" />
        </div>
      </section>

      <BlindingLight />

      <section className="about">
        <Copy variant="flicker">
          <p className="mono">El Manifiesto</p>
        </Copy>
        <div className="about-copy">
          <Copy>
            <div className="container">
              <h6 className="type-2">
                Deadlock Studios nació de una sola convicción: los juegos deben
                dejar marcas. No de las que se olvidan cuando bajan los
                créditos, sino de las que siguen pesando en el pecho días
                después. Diseñamos mundos arraigados en la tensión, el silencio
                y la consecuencia.
              </h6>

              <h6 className="type-2">
                Nuestro trabajo bebe de la cultura de la vigilancia, la
                arquitectura brutalista y el horror silencioso de los sistemas
                que no se ven pero se sabe que observan. No perseguimos
                tendencias ni zonas de confort. Construimos experiencias que
                operan sobre el instinto y la atmósfera, donde el jugador nunca
                tiene el control total y el entorno nunca se comprende del todo.
              </h6>
            </div>
          </Copy>
        </div>
      </section>

      <FeaturedProjects />

      <Team />

      <Footer />
    </>
  );
}
