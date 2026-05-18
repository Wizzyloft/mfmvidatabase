import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-container glass">
            <div className="footer-content">
                <div className="footer-branding">
                    <h3>Mountain of Fire and Miracles Ministries</h3>
                    <p className="subtitle">Lagos Region 84, Victoria Island</p>
                </div>
                <div className="footer-details">
                    <p>Designed for the digital administration of our congregation.</p>
                    <p>&copy; {new Date().getFullYear()} MFM Ministries. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
