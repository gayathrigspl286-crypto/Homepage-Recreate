import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import logoImage from "../images/img_1.webp";

function Navbar() {
  const [navActive, setNavActive] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleNav = () => setNavActive(!navActive);
  const closeMenu = () => setNavActive(false);

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <nav className="navbar">
      {/* Left side logo */}
      <div className="logo">
        <img src={logoImage} alt="Logo" />
        <h1>GRASPEAR</h1>
      </div>

      {/* Hamburger menu (mobile view) */}
      <div
        className={`nav_hamburger ${navActive ? "active" : ""}`}
        onClick={toggleNav}
      >
        <span className="line"></span>
        <span className="line"></span>
        <span className="line"></span>
      </div>

      {/* Right side links */}
      <ul className={`nav-links nav-right ${navActive ? "active" : ""}`}>
        <li>
          <NavLink to="/" onClick={closeMenu} className="nav-link">
            Home
          </NavLink>
        </li>

        {/* Product with Dropdown (CLICK based) */}
        <li className={`dropdown ${dropdownOpen ? "open" : ""}`}>
          <span
            className="nav-link dropdown-toggle"
            onClick={toggleDropdown}
            style={{ cursor: "pointer" }}
          >
            Product ▾
          </span>
          {dropdownOpen && (
            <ul className="dropdown-menu">
              <li>
                <NavLink
                  to="/product/category1"
                  onClick={closeMenu}
                  className="dropdown-item"
                >
                  AIMS
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/product/category2"
                  onClick={closeMenu}
                  className="dropdown-item"
                >
                  Xi-Performer
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/product/category3"
                  onClick={closeMenu}
                  className="dropdown-item"
                >
                  Xpedit Pro - inTag
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/product/category3"
                  onClick={closeMenu}
                  className="dropdown-item"
                >
                  JSL
                </NavLink>
              </li>
            </ul>
          )}
        </li>

        <li>
          <NavLink to="/about" onClick={closeMenu} className="nav-link">
            About Us
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" onClick={closeMenu} className="nav-link">
            Contact Us
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
