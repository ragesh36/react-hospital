import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <div className="logo mb-4">
                            <img src={logo} alt="Deepam Hospital Logo" className="logo-img footer-logo" />
                        </div>
                        <p className="text-gray">
                            Providing world-class women's healthcare with compassion and excellence. Your health is our mission.
                        </p>
                        <div className="social-icons">
                            <a href="#"><Facebook size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#doctors">Our Doctors</a></li>
                            <li><a href="#appointment">Book Appointment</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3>Our Services</h3>
                        <ul>
                            <li><a href="#">Reproductive Medicine</a></li>
                            <li><a href="#">Cosmetic Gynecology</a></li>
                            <li><a href="#">Infertility Treatment</a></li>
                            <li><a href="#">Women's Health</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h3>Contact Us</h3>
                        <ul className="contact-list">
                            <li>
                                <MapPin size={18} className="text-primary" />
                                <span>2/1, Ganapathy Nagar, Cuddalore Main Road, Vazhapady (PO & TK), Salem - 636115, Tamil Nadu, India</span>
                            </li>
                            <li>
                                <Phone size={18} className="text-primary" />
                                <span>+91 99 43 900 600</span>
                            </li>
                            <li>
                                <Mail size={18} className="text-primary" />
                                <span>deepamhosvpy@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2024 Deepam Hospital. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
