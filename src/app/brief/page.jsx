import "./brief.css";

import Copy from "@/components/Copy/Copy";
import Footer from "@/components/Footer/Footer";

// brief page — project case study sections
const Brief = () => {
  return (
    <>
      <section className="brief-hero">
        <div className="brief-hero-header">
          <Copy animateOnScroll={false} delay={0.65}>
            <h2 className="type-2">Sujeto Identificado</h2>
          </Copy>
        </div>
      </section>

      <section className="brief-banner-img">
        <div className="brief-banner-img-wrapper">
          <img src="/brief/brief-img-1.jpg" alt="" />
        </div>
      </section>

      <section className="brief-overview">
        <div className="brief-overview-header">
          <div className="container">
            <Copy>
              <h2 className="type-2">
                Un rostro en la transmisión que lo cambia todo
              </h2>
            </Copy>
            <Copy variant="flicker">
              <p className="mono">2022 - 2025</p>
            </Copy>
          </div>
        </div>

        <div className="brief-overview-content">
          <div className="container">
            <div className="brief-overview-content-col">
              <Copy variant="flicker">
                <p className="mono">Informe del Proyecto</p>
              </Copy>
            </div>
            <div className="brief-overview-content-col">
              <Copy>
                <h5 className="type-2">
                  Sujeto Identificado es un thriller de sigilo construido
                  alrededor de una red de vigilancia fracturada y un expediente
                  sin resolver. El jugador opera desde detrás de un muro de
                  monitores, rebobinando grabaciones degradadas, cruzando marcas
                  de tiempo y señalando objetivos que pueden existir o no. Nada
                  está confirmado. Cada identificación desencadena una cadena de
                  eventos que no puede deshacerse.
                </h5>
              </Copy>

              <Copy variant="flicker">
                <p className="mono">Ver Tráiler</p>
              </Copy>
            </div>
          </div>
        </div>
      </section>

      <section className="brief-images">
        <div className="brief-images-container">
          <div className="container">
            <div className="brief-img">
              <img src="/brief/brief-img-2.jpg" alt="" />
            </div>

            <div className="brief-img">
              <img src="/brief/brief-img-3.jpg" alt="" />
            </div>

            <div className="brief-img">
              <img src="/brief/brief-img-4.jpg" alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="next-brief">
        <div className="next-brief-header">
          <Copy variant="flicker">
            <p className="mono">Siguiente Proyecto</p>
          </Copy>
          <Copy>
            <h2 className="type-2">Expediente 09</h2>
          </Copy>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Brief;
