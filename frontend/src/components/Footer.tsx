import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="footer-section">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <h2 className="title-gold">Aalishaan Events</h2>
                    <p className="footer-slogan">Curating magic since day one.</p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#about">Our Story</a></li>
                        <li><a href="#services">Expertise</a></li>
                        <li><a href="#weddings">Weddings</a></li>
                    </ul>
                </div>

                <div className="footer-socials">
                    <h3>Connect with Us</h3>
                    <div className="social-icons">
                        <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                        <a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a>
                        <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Aalishaan Event Management. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
