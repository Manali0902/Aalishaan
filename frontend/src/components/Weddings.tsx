import React from 'react';

const Weddings: React.FC = () => {
    return (
        <section id="weddings" className="weddings-section section-padding">
            <div className="container">
                <div className="weddings-header animate-on-scroll">
                    <h2 className="title-gold section-title">Royal Weddings</h2>
                    <p className="weddings-subtitle">Where every frame is a masterpiece</p>
                </div>

                <div className="weddings-gallery">
                    <div className="wedding-card animate-on-scroll image-overlay">
                        <img src="/YashMuskan.webp" alt="Yash and Muskan Wedding" className="wedding-img" />
                        <div className="wedding-info">
                            <h3>Yash & Muskan</h3>
                            <p>A beautiful union celebrated with divine elegance.</p>
                        </div>
                    </div>

                    <div className="wedding-card animate-on-scroll image-overlay" style={{ animationDelay: "0.2s" }}>
                        <img src="/KshitijSaloni.jpg" alt="Kshitij and Saloni Wedding" className="wedding-img" />
                        <div className="wedding-info">
                            <h3>Kshitij & Saloni</h3>
                            <p>A majestic affair that captured the essence of true love.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Weddings;
