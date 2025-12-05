import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3 sticky-top">
        <div className="container-fluid">

          <NavLink className="navbar-brand text-white fw-bold" to="/">
            HyCare Engineering
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">

              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/about">
                  About
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/information">
                  User Information
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/Cnc">
                 Production Information
                </NavLink>
              </li>
               <li className="nav-item">
                <NavLink className="nav-link" to="/Contact">
                 Contact
                </NavLink>
              </li>

            </ul>
          </div>

        </div>
      </nav>
    </>
  );
};

export default Navbar;
