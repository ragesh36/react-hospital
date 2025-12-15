import React from 'react';
import { motion } from 'framer-motion';
import drSureshKumar from '../assets/doctor-suresh-kumar.jpg';
import drSSureshKumar from '../assets/s-suresh-kumar.jpg';
import drKathirvelKumaran from '../assets/dr-kathirvel-kumaran.jpg';
import drNithyananth from '../assets/dr-s-nithyananth.jpg';

const doctors = [
    {
        name: "Dr. K. Suresh Kumar",
        specialty: "Founder And Managing Director",
        credentials: "MBBS., MS., D.Lap - Laparoscopic Surgeon",
        image: drSureshKumar
    },
    {
        name: "Dr. S. Suresh Kumar",
        specialty: "Plastic Surgeon",
        credentials: "MBBS., MS., M.Ch",
        image: drSSureshKumar
    },
    {
        name: "Dr. Karthirvel Kumaran",
        specialty: "Surgical Oncologist",
        credentials: "MCH",
        image: drKathirvelKumaran
    },
    {
        name: "Dr. S. Nithyananth",
        specialty: "Orthopedics & Trauma Surgeon",
        credentials: "MS",
        image: drNithyananth
    }
];

const Doctors = () => {
    return (
        <section id="doctors" className="section bg-light">
            <div className="container">
                <div className="text-center mb-12">
                    <div className="section-badge">Our Medical Team</div>
                    <h2 className="section-title">Meet Our Expert <span className="text-primary">Specialists</span></h2>
                    <p className="section-desc">Our team of highly qualified and experienced doctors is committed to providing exceptional medical care with compassion and expertise.</p>
                </div>

                <div className="doctors-grid">
                    {doctors.map((doctor, index) => (
                        <motion.div
                            key={index}
                            className="doctor-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="doctor-image">
                                <img src={doctor.image} alt={doctor.name} />
                            </div>
                            <div className="doctor-info">
                                <h3>{doctor.name}</h3>
                                <p className="doctor-specialty">{doctor.specialty}</p>
                                <p className="doctor-credentials">{doctor.credentials}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Doctors;
