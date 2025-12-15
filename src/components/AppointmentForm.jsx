import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Send, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const AppointmentForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [activeTab, setActiveTab] = useState('form');

    const onSubmit = (data) => {
        alert(`Appointment Request Sent!\nName: ${data.name}\nDate: ${data.date}`);
        console.log(data);
    };

    const handleWhatsApp = (e) => {
        e.preventDefault();
        const phoneNumber = "919943900600";
        const message = "Hello, I would like to book an appointment at Deepam Hospital.";
        window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <section id="appointment" className="section appointment-section">
            <div className="container">
                <div className="appointment-wrapper">
                    <div className="appointment-content">
                        <h2 className="text-white">Book an <span className="text-accent">Appointment</span></h2>
                        <p className="text-white-opaque">Schedule your visit with our specialists easily. Choose between filling out the form or chatting with us on WhatsApp for quick scheduling.</p>

                        <div className="appointment-features">
                            <div className="feature">
                                <div className="feature-icon">24/7</div>
                                <div>
                                    <h4>Emergency Support</h4>
                                    <p>Always available for you</p>
                                </div>
                            </div>
                            <div className="feature">
                                <div className="feature-icon">dr</div>
                                <div>
                                    <h4>Expert Specialists</h4>
                                    <p>Top-tier medical professionals</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <motion.div
                        className="appointment-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="tabs">
                            <button
                                className={`tab-btn ${activeTab === 'form' ? 'active' : ''}`}
                                onClick={() => setActiveTab('form')}
                            >
                                Online Form
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'whatsapp' ? 'active' : ''}`}
                                onClick={() => setActiveTab('whatsapp')}
                            >
                                WhatsApp Booking
                            </button>
                        </div>

                        {activeTab === 'form' ? (
                            <form onSubmit={handleSubmit(onSubmit)} className="booking-form">
                                <div className="form-group">
                                    <label>Full Name *</label>
                                    <input
                                        {...register("name", { required: true })}
                                        placeholder="Enter your name"
                                        className={errors.name ? 'error' : ''}
                                    />
                                    {errors.name && <span className="error-msg">Name is required</span>}
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Phone Number *</label>
                                        <input
                                            {...register("phone", {
                                                required: "Phone is required",
                                                pattern: {
                                                    value: /^[0-9]{10}$/,
                                                    message: "Enter valid 10-digit phone number"
                                                }
                                            })}
                                            placeholder="Enter phone number"
                                            className={errors.phone ? 'error' : ''}
                                        />
                                        {errors.phone && <span className="error-msg">{errors.phone.message}</span>}
                                    </div>
                                    <div className="form-group">
                                        <label>Email Address *</label>
                                        <input
                                            type="email"
                                            {...register("email", {
                                                required: "Email is required",
                                                pattern: {
                                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                    message: "Enter valid email address"
                                                }
                                            })}
                                            placeholder="Enter email address"
                                            className={errors.email ? 'error' : ''}
                                        />
                                        {errors.email && <span className="error-msg">{errors.email.message}</span>}
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Aadhar ID *</label>
                                    <input
                                        {...register("aadhar", {
                                            required: "Aadhar ID is required",
                                            pattern: {
                                                value: /^[0-9]{12}$/,
                                                message: "Enter valid 12-digit Aadhar number"
                                            }
                                        })}
                                        placeholder="Enter 12-digit Aadhar number"
                                        maxLength="12"
                                        className={errors.aadhar ? 'error' : ''}
                                    />
                                    {errors.aadhar && <span className="error-msg">{errors.aadhar.message}</span>}
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Date *</label>
                                        <input
                                            type="date"
                                            {...register("date", { required: "Date is required" })}
                                            className={errors.date ? 'error' : ''}
                                        />
                                        {errors.date && <span className="error-msg">{errors.date.message}</span>}
                                    </div>
                                    <div className="form-group">
                                        <label>Department *</label>
                                        <select
                                            {...register("department", { required: "Department is required" })}
                                            className={errors.department ? 'error' : ''}
                                        >
                                            <option value="">Select Department</option>
                                            <option value="Test Tube Baby Centre">Test Tube Baby Centre</option>
                                            <option value="General Surgery">General Surgery</option>
                                            <option value="Obstetrics & Gynaecology">Obstetrics & Gynaecology</option>
                                            <option value="Laparohysteroscopy">Laparohysteroscopy Procedures</option>
                                            <option value="Plastic & Cosmetic Surgery">Plastic & Cosmetic Surgery</option>
                                            <option value="Gynecomastia">Gynecomastia</option>
                                            <option value="Urology">Urology</option>
                                            <option value="Anti-aging">Anti-aging</option>
                                            <option value="Pediatrics & Neonatology">Pediatrics & Neonatology</option>
                                            <option value="Pediatric Surgery">Pediatric Surgery</option>
                                            <option value="Surgical Oncology">Surgical Oncology</option>
                                            <option value="Hypogonadism">Hypogonadism</option>
                                            <option value="Neurology & Neuro Surgery">Neurology & Neuro Surgery</option>
                                            <option value="Faciomaxillary Surgery">Faciomaxillary Surgery</option>
                                            <option value="Diabetology">Diabetology</option>
                                            <option value="Trauma & Orthopedic Care">Trauma & Orthopedic Care</option>
                                            <option value="Men's Health Care">Men's Health Care</option>
                                            <option value="ENT">ENT</option>
                                            <option value="Buried Penis">Buried Penis</option>
                                            <option value="Erectile Dysfunction">Erectile Dysfunction</option>
                                            <option value="Peyronie's Disease">Peyronie's Disease</option>
                                        </select>
                                        {errors.department && <span className="error-msg">{errors.department.message}</span>}
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Message *</label>
                                    <textarea
                                        {...register("message", { required: "Message is required" })}
                                        rows="3"
                                        placeholder="Describe your problem or reason for visit"
                                        className={errors.message ? 'error' : ''}
                                    ></textarea>
                                    {errors.message && <span className="error-msg">{errors.message.message}</span>}
                                </div>

                                <button type="submit" className="btn btn-primary full-width">
                                    Confirm Appointment <Send size={16} />
                                </button>
                            </form>
                        ) : (
                            <div className="whatsapp-box">
                                <div className="wa-icon-large">
                                    <MessageCircle size={64} color="#25D366" />
                                </div>
                                <h3>Book via WhatsApp</h3>
                                <p>Connect directly with our reception desk for immediate booking.</p>
                                <button onClick={handleWhatsApp} className="btn btn-whatsapp full-width">
                                    Chat on WhatsApp
                                </button>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AppointmentForm;
