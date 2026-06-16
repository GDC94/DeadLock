import "./ContactSurface.css";

import Copy from "@/components/Copy/Copy";
import TrailContainer from "@/components/TrailContainer/TrailContainer";

// shared contact surface — mouse trail + contact details
// single source of truth, rendered by both /connect and /contact
const ContactSurface = () => {
  return (
    <section className="contact-page">
      <TrailContainer />

      <div className="contact-copy">
        <div className="contact-copy-main">
          <Copy animateOnScroll={false} delay={0.65}>
            <div className="contact-col-copy">
              <h6 className="contact-header type-2">Deadlock Studios</h6>
              <h6 className="type-2">Tokio / Berlín / Buenos Aires</h6>
              <h6 className="type-2">Unidad 09, Bunker Lane</h6>
              <h6 className="type-2">52.5200 / 13.4050</h6>
              <h6 className="type-2">DE-7X01</h6>
            </div>

            <div className="contact-col-copy">
              <h6 className="type-2">Abrir un canal</h6>
              <h6 className="type-2">hello@deadlock.com</h6>
              <h6 className="type-2">Instagram / YouTube / X</h6>
              <h6 className="type-2">+(54) 11 3333 4444</h6>
            </div>
          </Copy>
        </div>

        <div className="contact-copy-footer">
          <Copy animateOnScroll={false} variant="flicker" delay={1}>
            <div className="container">
              <p className="mono">&copy; 2025 Deadlock Inc.</p>
            </div>
          </Copy>
        </div>
      </div>
    </section>
  );
};

export default ContactSurface;
