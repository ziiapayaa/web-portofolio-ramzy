import React from "react";
import spotifyImg from "../../assets/spotify.png";
import "./footer.css";

const Footer = () => {
  return (
    <footer id="footer">
      <div className="footer__container">
        <div className="footer__info">
          {/* Bagian Tulisan Click Here */}
          <span className="footer__subtitle">Click Here</span>

          <div className="footer__section">
            <a
              target="_blank"
              rel="noreferrer noopener"
              href="https://instagram.com/rmzysptra"
            >
              <i className="fab fa-instagram"></i> Instagram
            </a>

            <a
              target="_blank"
              rel="noreferrer noopener"
              href="https://open.spotify.com/user/31b7jafb6wvoj5fkyyb7edhxwhvy?si=710e3d1389544cf2"
            >
              <i className="fab fa-spotify"></i> Spotify
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;