import React from 'react';
import { Calendar, ArrowRight, Award, Users, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import hospitalBuilding from '../assets/unnamed.jpg';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="badge">🏥 NABH Accredited Multi-Speciality Hospital</div>
                    <h1>Best Multi-Speciality Hospital in <span className="text-primary">Salem</span></h1>
                    <p className="hero-subtitle">Founded in 2003 by Dr. K. Suresh Kumar and Dr. A. Akilambal, Deepam Hospital has been a beacon of healthcare excellence in Vazhapady. From a trusted consultation center to a comprehensive NABH-accredited Multi-Speciality Hospital, we've grown with the community's trust.</p>
                    <p className="hero-highlight">Over two decades of providing <strong>satisfactory and affordable healthcare solutions</strong> to the people of Salem and its suburbs.</p>
                    <div className="hero-buttons">
                        <a href="#appointment" className="btn btn-primary btn-large">
                            <Calendar size={20} />
                            Book Consultation
                        </a>
                        <a href="#services" className="btn btn-outline btn-large">
                            Explore Services
                            <ArrowRight size={20} />
                        </a>
                    </div>
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon">
                                <Award size={24} />
                            </div>
                            <div>
                                <h3>Since 2003</h3>
                                <p>20+ Years of Trust</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">
                                <Users size={24} />
                            </div>
                            <div>
                                <h3>NABH</h3>
                                <p>Accredited Hospital</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h3>24/7</h3>
                                <p>Emergency Care</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-image"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div className="hero-image-wrapper">
                        <img src={hospitalBuilding} alt="Deepam Hospital Building" />
                        <div className="floating-badge">
                            <div className="badge-icon">⭐</div>
                            <div>
                                <h4>Trusted by Thousands</h4>
                                <p>Salem's Premier Healthcare</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
