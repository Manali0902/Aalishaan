import React from 'react';

const reelsUrls = [
    "https://www.instagram.com/reel/DVPCmOmk42e/embed",
    "https://www.instagram.com/reel/DVGMLs1iuSy/embed",
    "https://www.instagram.com/reel/DVVsC8YDUrc/embed",
    "https://www.instagram.com/reel/DVAlYJOE2VY/embed",
    "https://www.instagram.com/reel/DQy1MwcjZVq/embed",
    "https://www.instagram.com/reel/DJ4BY0zSCir/embed"
];

const InstagramFeeds: React.FC = () => {
    return (
        <section id="instagram" className="instagram-section section-padding">
            <div className="container">
                <div className="instagram-header animate-on-scroll">
                    <h2 className="title-gold section-title">Captured Moments</h2>
                    <p className="instagram-subtitle">A glimpse into our magical journey, straight from Instagram.</p>
                </div>

                <div className="instagram-grid">
                    {reelsUrls.map((url, index) => (
                        <div key={index} className="reel-card glass-panel animate-on-scroll" style={{ animationDelay: `${index * 0.15}s` }}>
                            <iframe
                                src={url}
                                width="100%"
                                height="450"
                                frameBorder="0"
                                scrolling="no"
                                allowTransparency={true}
                                title={`Instagram Reel ${index + 1}`}
                            ></iframe>
                        </div>
                    ))}
                </div>

                <div className="instagram-cta animate-on-scroll">
                    <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="btn-primary">
                        Follow Us on Instagram
                    </a>
                </div>
            </div>
        </section>
    );
};

export default InstagramFeeds;
