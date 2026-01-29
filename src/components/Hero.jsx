import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1 className="hero-title">
                    <span className="slide-up">Visual</span>
                    <span className="slide-up delay-1">Identity</span>
                    <span className="slide-up delay-2 highlight">Expert</span>
                </h1>
                <p className="hero-subtitle">
                    Crafting digital experiences that captivate and convert.
                </p>
                <div className="hero-cta">
                    <a href="#work" className="btn-primary">View Portfolio</a>
                </div>
            </div>
            <div className="hero-decoration">
                {/* Abstract decorative elements */}
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
            </div>
        </section>
    );
};

export default Hero;
