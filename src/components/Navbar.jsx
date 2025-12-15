import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import logo from '../assets/logo.png';
import nabhLogo from '../assets/NABH-Deepam-Hospital.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <div className="logo">
                    <img src={logo} alt="Deepam Hospital Logo" className="logo-img" />
                </div>

                <div className={`nav-links ${isOpen ? 'active' : ''}`}>
                    <a href="#home" onClick={() => setIsOpen(false)}>Home</a>
                    <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
                    <a href="#doctors" onClick={() => setIsOpen(false)}>Doctors</a>
                    <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
                    <div className="mobile-cta">
                        <a href="#appointment" className="btn btn-primary" onClick={() => setIsOpen(false)}>Book Now</a>
                    </div>
                </div>

                <div className="nav-actions">
                    <div className="nabh-badge">
                        <img src={nabhLogo} alt="NABH Accredited" className="nabh-logo" />
                    </div>
                    <div className="contact-info-nav">
                        <Phone size={18} className="text-primary" />
                        <span>+91 99 43 900 600</span>
                    </div>
                    <a href="#appointment" className="btn btn-primary desktop-cta">Book Appointment</a>
                    <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
