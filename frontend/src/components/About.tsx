import React from 'react';

const About: React.FC = () => {
    return (
        <section id="about" className="about-section section-padding">
            <div className="container about-grid">
                <div className="about-text animate-on-scroll">
                    <h2 className="title-gold section-title">Our Legacy</h2>
                    <h3 className="section-subtitle">Founded by a Passionate Young Couple</h3>
                    <p>
                        At Aalishaan Events, we don't just organize events; we weave stories of love, passion,
                        and unforgettable moments. Founded by a dynamic young couple, our vision has always been
                        to bring monumental visions to life with extraordinary precision and majestic charm.
                    </p>
                    <p>
                        Our dedication to excellence is unparalleled. We proudly hold a <strong>Guinness Book of World Records</strong>
                        award, a testament to our commitment to creating boundary-pushing, iconic events that leave a lasting legacy.
                    </p>
                    <img src="/logo-text.jpeg" alt="Aalishaan Events Text" className="about-logo-text" />
                </div>

                <div className="about-video-container animate-on-scroll">
                    <div className="video-wrapper gold-border">
                        <video autoPlay loop muted playsInline>
                            <source src="/video.mov" type="video/quicktime" />
                            {/* Fallback for browsers that don't support mov */}
                            <source src="/video.mov" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        <div className="record-badge">
                            <span className="badge-text" title="Guinness World Record Holder">GWR</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
