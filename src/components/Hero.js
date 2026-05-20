import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <h1>Hi, I'm Vinay Singh</h1>
        <p>Front End Developer | Designer | Creator</p>
        <p className="hero-subtitle">I build beautiful and functional web experiences</p>
        <button className="hero-button" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>Get In Touch</button>
      </div>
    </section>
  );
}

export default Hero;