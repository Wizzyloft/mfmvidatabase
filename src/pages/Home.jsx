import React from 'react';
import { Link } from 'react-router-dom';
import { Users, UserPlus, ShieldCheck } from 'lucide-react';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            <div className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">
                        <span className="gradient-text fade-in-up">Member Database</span>
                        <br />
                        <span className="fade-in-up delay-1">Management System</span>
                    </h1>
                    <p className="hero-subtitle fade-in-up delay-2">
                        A secure and modern platform for registering and managing congregation records at Mountain of Fire and Miracles Ministries, Lagos Region 84, Victoria Island.
                    </p>
                    <div className="hero-actions fade-in-up delay-3">
                        <Link to="/register" className="btn btn-primary btn-lg">
                            <UserPlus size={20} />
                            Register New Member
                        </Link>
                    </div>
                </div>
            </div>

            <div className="features-grid">
                <div className="feature-card glass">
                    <div className="feature-icon bg-purple-light">
                        <UserPlus size={32} color="white" />
                    </div>
                    <h3>Easy Registration</h3>
                    <p>Seamlessly enroll new members with a modern, responsive, and intuitive interface that works on mobile devices.</p>
                </div>

                <div className="feature-card glass">
                    <div className="feature-icon bg-gold">
                        <Users size={32} color="white" />
                    </div>
                    <h3>Centralized Database</h3>
                    <p>Securely store and retrieve comprehensive member details, ensuring organized data access for church management.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
