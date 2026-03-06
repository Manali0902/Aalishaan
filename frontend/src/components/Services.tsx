import React from 'react';

const servicesList = [
    { title: "Weddings", icon: "💍", desc: "Crafting your perfect fairy-tale day." },
    { title: "Baby Showers", icon: "🍼", desc: "Welcoming new life with joy and elegance." },
    { title: "Inaugurations", icon: "🎀", desc: "Starting your new journey with grandeur." },
    { title: "Corporate Events", icon: "🏢", desc: "Professional, flawless, and impactful." },
    { title: "Cultural Nights", icon: "🎭", desc: "Celebrating heritage with vibrant colors." },
    { title: "Festive Eves", icon: "✨", desc: "Creating magical holiday experiences." },
    { title: "Anchoring", icon: "🎤", desc: "Our specialty: engaging and charismatic hosting." }
];

const Services: React.FC = () => {
    return (
        <section id="services" className="services-section section-padding">
            <div className="container">
                <div className="services-header animate-on-scroll">
                    <h2 className="title-gold section-title">Our Expertise</h2>
                    <p className="services-subtitle">Flawless execution across a spectrum of celebrations</p>
                </div>

                <div className="services-grid">
                    {servicesList.map((service, index) => (
                        <div key={index} className="service-card glass-panel animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="service-icon">{service.icon}</div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-desc">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
