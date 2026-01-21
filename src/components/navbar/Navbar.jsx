import React, { useState } from "react";
import "./navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);

    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={`navbar ${menuOpen ? "active" : ""}`}>
      <div className="nav__name">
        <span>Hi Everyone</span>
      </div>
      
      <div className={`nav__container ${menuOpen ? "open" : ""}`}>
        <div className="nav__menu">
          
          {/* Link Home */}
          <a href="#header" onClick={(e) => handleScroll(e, "header")}>
            <span className="nav__link">Home</span>
          </a>

          {/* Link About */}
          <a href="#about" onClick={(e) => handleScroll(e, "about")}>
            <span className="nav__link">About</span>
          </a>

          {/* Link Work (NONAKTIF) */}
          {/* <a href="#work" onClick={(e) => handleScroll(e, "work")}> */}
            {/* <span className="nav__link">Work</span> */}
          {/* </a> */}

          {/* Link Medsos (NONAKTIFKAN BAGIAN INI) */}
          {/* <a href="#footer" onClick={(e) => handleScroll(e, "footer")}>
            <span className="nav__link">Medsos</span>
          </a> 
          */}

        </div>
        <div className="nav__contact">
          {/* Konten lainnya */}
        </div>
      </div>

      <div className="hamburger-menu" onClick={toggleMenu}>
        <div className={`hamburger ${menuOpen ? "open" : ""}`}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;