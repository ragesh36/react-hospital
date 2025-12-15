import React from 'react';
import { Baby, Scissors, Heart, Activity, Sparkles, Users, Stethoscope, Clock, Shield, Syringe, User, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
    {
        icon: <Baby size={28} />,
        title: "Test Tube Baby Centre",
        desc: "Advanced assisted reproductive technology with state-of-the-art IVF facilities."
    },
    {
        icon: <Scissors size={28} />,
        title: "General Surgery",
        desc: "Comprehensive surgical care with minimally invasive techniques."
    },
    {
        icon: <Heart size={28} />,
        title: "Obstetrics & Gynaecology",
        desc: "Complete women's health services from pregnancy to menopause."
    },
    {
        icon: <Activity size={28} />,
        title: "Laparohysteroscopy Procedures",
        desc: "Advanced minimally invasive gynecological procedures."
    },
    {
        icon: <Sparkles size={28} />,
        title: "Plastic & Cosmetic Surgery",
        desc: "Aesthetic and reconstructive surgery with expert care."
    },
    {
        icon: <User size={28} />,
        title: "Gynecomastia",
        desc: "Specialized treatment for male breast reduction."
    },
    {
        icon: <Stethoscope size={28} />,
        title: "Urology",
        desc: "Comprehensive urological care and advanced treatments."
    },
    {
        icon: <Clock size={28} />,
        title: "Anti-aging",
        desc: "Rejuvenation treatments and age management therapies."
    },
    {
        icon: <Baby size={28} />,
        title: "Pediatrics & Neonatology",
        desc: "Expert care for newborns, infants, and children."
    },
    {
        icon: <Scissors size={28} />,
        title: "Pediatric Surgery",
        desc: "Specialized surgical care for children with compassion."
    },
    {
        icon: <Shield size={28} />,
        title: "Surgical Oncology",
        desc: "Advanced cancer surgery with multidisciplinary approach."
    },
    {
        icon: <Syringe size={28} />,
        title: "Hypogonadism",
        desc: "Hormone replacement therapy and endocrine care."
    },
    {
        icon: <Activity size={28} />,
        title: "Neurology & Neuro Surgery",
        desc: "Expert neurological care and advanced brain surgery."
    },
    {
        icon: <Users size={28} />,
        title: "Faciomaxillary Surgery",
        desc: "Specialized facial and jaw reconstruction procedures."
    },
    {
        icon: <Heart size={28} />,
        title: "Diabetology",
        desc: "Comprehensive diabetes management and prevention."
    },
    {
        icon: <Shield size={28} />,
        title: "Trauma & Orthopedic Care",
        desc: "Emergency trauma care and orthopedic treatments."
    },
    {
        icon: <User size={28} />,
        title: "Men's Health Care",
        desc: "Comprehensive health services tailored for men."
    },
    {
        icon: <Stethoscope size={28} />,
        title: "ENT",
        desc: "Ear, nose, and throat treatments with advanced care."
    },
    {
        icon: <Zap size={28} />,
        title: "Buried Penis",
        desc: "Specialized surgical correction procedures."
    },
    {
        icon: <Heart size={28} />,
        title: "Erectile Dysfunction",
        desc: "Confidential treatment with proven therapies."
    },
    {
        icon: <Activity size={28} />,
        title: "Peyronie's Disease",
        desc: "Advanced treatment options for penile curvature."
    }
];

const Services = () => {
    return (
        <section id="services" className="section services-section">
            <div className="container">
                <div className="text-center section-header">
                    <div className="section-badge">Our Specialties</div>
                    <h2 className="section-title">Comprehensive Medical <span className="text-primary">Services</span></h2>
                    <p className="section-desc">Deepam Hospital offers a wide range of specialized medical services with cutting-edge technology and expert care across multiple disciplines.</p>
                </div>

                <div className="services-grid-large">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className="service-card-compact"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -5 }}
                        >
                            <div className="service-icon-compact">{service.icon}</div>
                            <div className="service-content-compact">
                                <h3>{service.title}</h3>
                                <p>{service.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
