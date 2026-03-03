import React from "react";
import "./hero.css";

const Hero = () => {

  const handleScrollToContact = () => {
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero">
      <div className="hero-content">

        <h3 className="hero-greet">Hey 👋, I am</h3>

        <h1 className="hero-name">Archit</h1>

        <h2 className="hero-role">Aspiring DevOps Engineer</h2>

        <p className="hero-desc">
          Dedicated and hardworking student with a strong interest in DevOps,
          cloud computing, and automation. Skilled in Linux, Git, Docker, and
          CI/CD pipelines, with a passion for continuous learning and
          improving system reliability. Focused on teamwork, efficiency,
          and delivering high-quality solutions in real-world environments.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary" onClick={handleScrollToContact}>
            Hire Me
          </button>

          <button className="btn-secondary" onClick={handleScrollToContact}>
            Let's Talk
          </button>
        </div>

      </div>
    </section>
  );
};

export default Hero;