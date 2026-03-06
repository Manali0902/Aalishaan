import React from 'react';


const Hero: React.FC = () => {
    return (
        <section className="hero-section">
            <div
                className="hero-background image-overlay"
                style={{ backgroundImage: "url('/logo-tree.jpeg')", backgroundPosition: "center", backgroundSize: "cover", backgroundRepeat: "no-repeat", opacity: 0.2 }}
            >
                {/* A beautiful dark background pattern or gradient overlay */}
            </div>

            <div className="hero-content container animate-on-scroll">
                <div className="logo-container">
                    <img src="/logo-tree.jpeg" alt="Aalishaan Events Tree" className="hero-logo-tree" />
                </div>

                <h1 className="hero-title title-gold">Crafting Timeless Elegance</h1>
                <p className="hero-subtitle">
                    Where dreams meet reality. We are Aalishaan Event Management, curating the most luxurious experiences,
                    from intimate gatherings to world-record breaking grand celebrations.
                </p>

                <a href="#about" className="btn-primary">Discover More</a>
            </div>
        </section>
    );
};

export default Hero;
