function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container-fluid px-4 text-center">
        <p className="small-label">CONTACT</p>

        <h2 className="contact-title">
          Let’s work <span>together.</span>
        </h2>

        <p className="section-text mx-auto">
          Have a project in mind or just want to say hello? I’d love to hear from you.
        </p>

        <div className="row mt-5">
          <div className="col-md-4 mb-4">
            <div className="contact-card">
              <span>EMAIL</span>
              <h4>antmike39@gmail.com</h4>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="contact-card">
              <span>WHATSAPP</span>
              <h4>+234 810 655 7511</h4>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="contact-card">
              <span>LINKEDIN</span>
              <h4>/in/tonysway</h4>
            </div>
          </div>
        </div>

        <a href="mailto:yourname@gmail.com" className="btn outline-btn mt-5">
          Send Message →
        </a>
      </div>
    </section>
  );
}

export default Contact;