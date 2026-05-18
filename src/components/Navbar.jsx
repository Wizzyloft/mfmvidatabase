import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();

    return (
        <header className="navbar glass">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    <img src="/logo.png" alt="MFM Logo" className="navbar-logo" />
                    <div className="navbar-text">
                        <h1>Mountain of Fire and Miracles Ministries</h1>
                        <span>Lagos Region 84, Victoria Island</span>
                    </div>
                </Link>
                <nav className="navbar-links">
                    <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
                    <Link to="/register" className={location.pathname === '/register' ? 'active' : ''}>Register</Link>
                    <Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>Admin Login</Link>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
