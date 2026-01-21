import React from "react";
import { Link } from "react-router-dom";
import "./about.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about__container">
        <div className="about__typography">
          <span>about me</span>
          <span>about me</span>
          <span>about me</span>
        </div>
        <div className="about__text">
          <span>
            Hi, I'm Ramzy.
            <span className="about__outline">
              {" "}
              I'm someone who enjoys quiet moments and meaningful activities.
            </span>{" "}
            In my free time, <span className="about__outline"> I love exploring melodies on the guitar </span> and
             <span className="about__outline"> spending time doing </span> things that help me grow
          </span>
          <span className="about__button">
            <Link to="/info">Click this</Link>
          </span>
        </div>
      </div>
    </section>
  );
};

export default About;
