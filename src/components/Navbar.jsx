function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg tony-navbar sticky-top">
      <div className="container-fluid px-4">

        <a className="navbar-brand tony-logo" href="#home">
          Mr<span>Sway</span>.
        </a>

        <button
          className="navbar-toggler tony-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#tonyNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="tonyNavbar">

          <ul className="navbar-nav mx-auto text-center">

            <li className="nav-item">
              <a className="nav-link" href="#work">
                Work
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#skills">
                Skills
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#about">
                About
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#contact">
                Contact
              </a>
            </li>

          </ul>

          <a className="btn hire-btn" href="#contact">
            Hire Me
          </a>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;