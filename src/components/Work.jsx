function Work() {
  const projects = [
    {
      title: "Premium Bank Website",
      tech: "REACT • BOOTSTRAP",
      text: "A modern banking website with premium layout, hero sections and responsive pages.",
      img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200",
      live: "https://your-premium-bank-site.com",
      code: "https://github.com/your-repo/premium-bank",
    },
    {
      title: "Motion Graphics App",
      tech: "REACT • FRAMER MOTION",
      text: "A creative animation project with hover effects and smooth transitions.",
      img: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200",
      live: "https://your-motion-graphics-app.com",
      code: "https://github.com/your-repo/motion-graphics",
    },
    {
      title: "Church Website",
      tech: "REACT • BOOTSTRAP",
      text: "A clean church website with gallery, services and contact pages.",
      img: "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1200",
      live: "https://your-church-site.com",
      code: "https://github.com/your-repo/church-website",
    },
    {
      title: "Business Landing Page",
      tech: "HTML • CSS • JAVASCRIPT",
      text: "A strong landing page focused on trust and conversion.",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200",
      live: "https://your-landing-page.com",
      code: "https://github.com/your-repo/landing-page",
    },
  ];

  return (
    <section id="work" className="section-padding">
      <div className="container-fluid px-4">
        <p className="small-label">SELECTED WORK</p>

        <div className="row align-items-end mb-5">
          <div className="col-lg-7">
            <h2 className="big-title">Projects that ship.</h2>
          </div>

          <div className="col-lg-4 offset-lg-1">
            <p className="section-text">
              A small set of digital products built with care from concept to launch.
            </p>
          </div>
        </div>

        <div className="row">
          {projects.map((project, index) => (
            <div className="col-lg-6 mb-4" key={index}>
              <div className="project-card">
                <img src={project.img} alt={project.title} />

                <div className="project-body">
                  <div className="d-flex justify-content-between flex-wrap">
                    <h3>{project.title}</h3>
                    <span>{project.tech}</span>
                  </div>

                  <p>{project.text}</p>

                  <div>
                    <a href={project.live} className="btn project-btn">
                      Live
                    </a>

                    <a href={project.code} className="btn project-btn-outline">
                      Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Work;