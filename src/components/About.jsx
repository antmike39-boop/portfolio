
import tonyImage from "../assets/swayboy1.jpeg";


function About() {
  return (
    <section id="about" className="about-section">
      <div className="container-fluid px-4">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="about-image">
              <img
                src={tonyImage}
                alt="Tony Sway"
              />
            </div>
          </div>

          <div className="col-lg-6">
            <p className="small-label">ABOUT</p>

            <h2 className="about-title">
              Designing with intent. <br />
              Building with craft.
            </h2>

            <p className="about-text">
              I am a frontend developer focused on building premium,
              responsive websites with clean layouts, strong typography,
              smooth interactions and modern user experiences.
            </p>

            <p className="about-text">
              I enjoy turning ideas into digital products that feel sharp,
              professional and futuristic.
            </p>

            <div className="stats">
              <div>
                <h3>1+</h3>
                <p>Years coding</p>
              </div>

              <div>
                <h3>15+</h3>
                <p>Projects built</p>
              </div>

              <div>
                <h3>100%</h3>
                <p>Growth mindset</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;