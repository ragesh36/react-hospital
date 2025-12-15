import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import founderImg from '../assets/founder.png';

const Founder = () => {
    return (
        <section className="section bg-light founder-section">
            <div className="container">
                <div className="founder-wrapper">
                    <motion.div
                        className="founder-image-col"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="image-frame">
                            <img
                                src={founderImg}
                                alt="Dr. A. Akilambal"
                                className="founder-img"
                            />
                            <div className="exp-badge">
                                <span className="years">15+</span>
                                <span className="text">Years Experience</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="founder-content"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="section-badge">Meet The Founder</div>

                        <h3 className="founder-name">Dr. A. Akilambal</h3>
                        <p className="founder-title">Founder and Managing Director</p>

                        <div className="founder-bio">
                            <p>Dr. A. Akilambal established her practice over 15 years ago, driven by a deep commitment to addressing the emotional and physical challenges of infertility. This passion led her to pursue specialized training in Reproductive Medicine in Germany and the U.K., defining key milestones in her distinguished career.</p>
                            <p>Expanding her expertise, she attained a Fellowship in Cosmetic Gynecology from the American Aesthetic Association.</p>
                            <p>Today, she leads our state-of-the-art unit in Salem, fully equipped to provide advanced aesthetic gynecology treatments with precision and compassionate care.</p>
                        </div>

                        <div className="credentials-grid">
                            <span className="cred-badge">MBBS</span>
                            <span className="cred-badge">DGO D.LAP</span>
                            <span className="cred-badge">DRM</span>
                            <span className="cred-badge">MRM</span>
                            <span className="cred-badge highlight">Fellowship in Cosmetic Gynecology</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Founder;
