import { motion } from "framer-motion";

function Hero() {
  return (
    <section id="home" className="hero-section">

      {/* GLOW EFFECTS */}
      <div className="hero-glow glow-1"></div>
      <div className="hero-glow glow-2"></div>

      {/* GRID */}
      <div className="grid-bg"></div>

      <div className="container hero-content">

        <div className="row align-items-center min-vh-100">

          {/* LEFT SIDE */}
          <div className="col-lg-7 text-center text-lg-start">

            {/* FUTURISTIC LABEL */}
            <motion.p
              className="small-label typing-label"
              initial={{ width: 0 }}
              animate={{ width: "fit-content" }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatDelay: 5,
                ease: "easeInOut",
              }}
            >
              FUTURISTIC FRONTEND EXPERIENCE
            </motion.p>

            {/* TITLE */}
            <h1 className="hero-main-title">
              Mr <span>Sway</span>
            </h1>

            {/* SUBTITLE */}
            <h2 className="hero-subtitle">
              Frontend Developer <br />
              & Digital Architect
            </h2>

            {/* DESCRIPTION */}
            <p className="hero-description">
              Designing premium digital experiences through
              clean code, modern visuals and cinematic interaction.
              Inspired by futuristic systems, motion and innovation.
            </p>

            {/* BUTTONS */}
            <div className="hero-buttons">

              <a href="#work" className="btn main-btn">
                Explore Projects
              </a>

              <a href="#contact" className="btn outline-btn">
                Let’s Talk
              </a>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-5 d-none d-lg-flex justify-content-center">

            <div className="arc-reactor-wrapper">

              <div className="arc-reactor">
                <div className="arc-inner"></div>
              </div>

              <div className="floating-card card-1">
                React
              </div>

              <div className="floating-card card-2">
                UI/UX
              </div>

              <div className="floating-card card-3">
                Motion
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* SCROLL */}
      <div className="scroll-indicator">
        SCROLL
      </div>

    </section>
  );
}

export default Hero;