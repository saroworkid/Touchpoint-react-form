import React, { useState, useEffect } from 'react';
import './ContactPage.css';
 

function ContactPage({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});

  const SUBJECT_OPTIONS = [
  { value: "Visitor Management", label: "Visitor Management" },
  { value: "Material Management", label: "Material Management" },
  { value: "Contract Management", label: "Contract Management" },
  { value: "Vendor Work Permit", label: "Vendor Work Permit" },
  { value: "Gate Registrar", label: "Gate Registrar" }
];

  // Reset errors and fields when modal opens or closes
  useEffect(() => {
    if (!isOpen) {
      setErrors({});
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));
    // Proactively clear error for this field
    if (errors[id]) {
      setErrors((prev) => ({
        ...prev,
        [id]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate
    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // Success - call the onSubmit callback
    onSubmit({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      subject: formData.subject,
      message: formData.message.trim()
    });
  };


  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  
 function validateContactForm({ name, email, phone, subject }) {
  const errors = {};

  if (!name?.trim()) errors.name = "Name is required";
  
  if (!email?.trim()) {
    errors.email = "Email is required";
    } 
  else if (!/^[a-zA-Z0-9._%+-]+@(?!gmail|yahoo|hotmail|outlook|live|icloud|aol)[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.trim())) {
  errors.email = "Please enter a valid work email address.";
    }

  if (!phone?.trim()) errors.phone = "Phone is required";
  
  else if (!/^\d{10}$/.test(phone.trim())) errors.phone = "Phone must be exactly 10 digits";

  if (!subject) errors.subject = "Subject is required";

  return { isValid: Object.keys(errors).length === 0, errors };
}

  
  return (
    <div
      className={`modal-overlay ${isOpen ? 'active' : ''}`}
      id="contactModal"
      onClick={handleOverlayClick}
    >
      <div className="formsection">
        <div className="head">
          <div className="icon">
            <h2>Contact us to discuss your needs</h2>
            <button className="close-btn" id="closeModal" onClick={onClose} aria-label="Close modal">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        <h1>Digital Transformation For Your Business Needs</h1>
        <p>Tell us what you need - we'll help you streamline operations, enhance efficiency, and build scalable digital solutions tailored to your business goals.</p>

        <form id="contactForm" onSubmit={handleSubmit} noValidate>
          <div className="gridgrp">
            <div className="formgroup">
              <label htmlFor="name">Name <span>*</span></label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'error' : ''}
                placeholder="Enter your name"
                required
                autoComplete="name"
              />
              {errors.name && <div className="error-message">{errors.name}</div>}
            </div>

            <div className="formgroup">
              <label htmlFor="email">Work email <span>*</span></label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
                placeholder="Enter your work email"
                required
                autoComplete="email"
              />
              {errors.email && <div className="error-message">{errors.email}</div>}
            </div>

            <div className="formgroup">
              <label htmlFor="phone">Phone No <span>*</span></label>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? 'error' : ''}
                placeholder="Enter your phone no"
                required
                autoComplete="tel"
              />
              {errors.phone && <div className="error-message">{errors.phone}</div>}
            </div>

            <div className="formgroup">
              <label htmlFor="subject">Subject <span>*</span></label>
                <select
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={errors.subject ? 'error' : ''}
                  required
                >           
                  {SUBJECT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {errors.subject && <div className="error-message">{errors.subject}</div>}
            </div>

          </div>

          <div className="formgroup2">
            <label htmlFor="message">Message (optional)</label>
            <textarea
              id="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Enter your message..."
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">Submit &rarr;</button>
          </div>
        </form>
      </div>
    </div>
  
  );
}

export default ContactPage;
