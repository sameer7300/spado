import React, { useState, useEffect } from 'react';
import type { PageHero as PageHeroType } from '../types';
import { getPageHero } from '../services/api';
import PageHero from '../components/PageHero';
import './ContactPage.css';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface ContactInfo {
  id: number;
  contact_type: string;
  label: string;
  value: string;
  icon: string;
  link_url?: string;
  description?: string;
}

const SUBJECT_CHOICES = [
  { value: 'General Inquiry', label: '💬 General Inquiry' },
  { value: 'Partnership', label: '🤝 Partnership' },
  { value: 'Media Request', label: '📺 Media Request' },
  { value: 'Careers', label: '💼 Careers' },
  { value: 'Support', label: '🛠️ Technical Support' },
  { value: 'Other', label: '📋 Other' }
];

const ContactPage: React.FC = () => {
  const [hero, setHero] = useState<PageHeroType | null>(null);
  const [contactInfo, setContactInfo] = useState<ContactInfo[]>([]);
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{[key: string]: string}>({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [heroResponse, contactData] = await Promise.all([
          getPageHero('contact').catch(() => null),
          fetch('http://127.0.0.1:8000/api/pages/contact-info/').then(res => res.json()).catch(() => ({ results: [] }))
        ]);
        
        setHero(heroResponse?.data || null);
        setContactInfo(contactData.results || []);
      } catch (err) {
        console.error('Error fetching contact data:', err);
      }
    };

    fetchData();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear field error when user starts typing
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const errors: {[key: string]: string} = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    }
    
    if (!formData.subject) {
      errors.subject = 'Please select a subject';
    }
    
    if (!formData.message.trim()) {
      errors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters long';
    }
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Get CSRF token first
      const csrfResponse = await fetch('http://127.0.0.1:8000/csrf-token/', {
        credentials: 'include'
      });
      const csrfData = await csrfResponse.json();
      
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('subject', formData.subject);
      formDataToSend.append('message', formData.message);
      formDataToSend.append('csrfmiddlewaretoken', csrfData.csrfToken);

      const response = await fetch('http://127.0.0.1:8000/contact-form/', {
        method: 'POST',
        body: formDataToSend,
        credentials: 'include',
        headers: {
          'X-CSRFToken': csrfData.csrfToken,
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          setSuccess(false);
        }, 5000);
      } else {
        setError('Failed to send message. Please try again.');
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const getContactIcon = (type: string, icon?: string) => {
    if (icon) return icon;
    
    switch (type) {
      case 'email': return 'fas fa-envelope';
      case 'phone': return 'fas fa-phone';
      case 'address': return 'fas fa-map-marker-alt';
      case 'website': return 'fas fa-globe';
      case 'social': return 'fas fa-share-alt';
      case 'fax': return 'fas fa-fax';
      case 'hours': return 'fas fa-clock';
      default: return 'fas fa-info-circle';
    }
  };

  const formatContactValue = (type: string, value: string, linkUrl?: string) => {
    if (linkUrl) {
      return (
        <a href={linkUrl} target="_blank" rel="noopener noreferrer" className="contact-link">
          {value}
        </a>
      );
    }
    
    switch (type) {
      case 'email':
        return <a href={`mailto:${value}`} className="contact-link">{value}</a>;
      case 'phone':
        return <a href={`tel:${value}`} className="contact-link">{value}</a>;
      case 'website':
        return <a href={value} target="_blank" rel="noopener noreferrer" className="contact-link">{value}</a>;
      default:
        return value;
    }
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      {hero ? (
        <PageHero
          title={hero.title}
          subtitle=""
          backgroundImage={hero.background_image}
        />
      ) : (
        <div className="custom-hero">
          <div className="hero-overlay"></div>
          <div className="container">
            <div className="hero-content">
              <div className="hero-badge">
                <i className="fas fa-envelope"></i>
                Get In Touch
              </div>
              <h1 className="hero-title">Contact Us</h1>
              <p className="hero-subtitle">
                Have questions or need assistance? Our dedicated team is here to help you every step of the way. 
                Reach out to us anytime, and we'll respond promptly with personalized solutions.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <section className="contact-content-section">
        <div className="container">
          <div className="contact-layout">
            
            {/* Contact Information */}
            <div className="contact-info-section">
              <div className="info-header">
                <h2 className="section-title">Get in Touch</h2>
                <p className="section-subtitle">
                  We're here to help and answer any question you might have. 
                  We look forward to hearing from you.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="contact-cards">
                {contactInfo.length > 0 ? (
                  contactInfo.map((info) => (
                    <div key={info.id} className="contact-card">
                      <div className="contact-icon">
                        <i className={getContactIcon(info.contact_type, info.icon)}></i>
                      </div>
                      <div className="contact-details">
                        <h4 className="contact-label">{info.label}</h4>
                        <div className="contact-value">
                          {formatContactValue(info.contact_type, info.value, info.link_url)}
                        </div>
                        {info.description && (
                          <p className="contact-description">{info.description}</p>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  // Default contact info if API fails
                  <>
                    <div className="contact-card">
                      <div className="contact-icon">
                        <i className="fas fa-envelope"></i>
                      </div>
                      <div className="contact-details">
                        <h4 className="contact-label">Email Address</h4>
                        <div className="contact-value">
                          <a href="mailto:info@spado.org.pk" className="contact-link">
                            info@spado.org.pk
                          </a>
                        </div>
                      </div>
                    </div>
                    
                    <div className="contact-card">
                      <div className="contact-icon">
                        <i className="fas fa-phone"></i>
                      </div>
                      <div className="contact-details">
                        <h4 className="contact-label">Phone Number</h4>
                        <div className="contact-value">
                          <a href="tel:+92512293659" className="contact-link">
                            +92-51-2293659
                          </a>
                        </div>
                      </div>
                    </div>
                    
                    <div className="contact-card">
                      <div className="contact-icon">
                        <i className="fas fa-map-marker-alt"></i>
                      </div>
                      <div className="contact-details">
                        <h4 className="contact-label">Office Address</h4>
                        <div className="contact-value">
                          4th Floor RDF Center, Near NHA Head Quarter, Islamabad
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Business Hours */}
              <div className="business-hours">
                <h3 className="hours-title">
                  <i className="fas fa-clock"></i>
                  Business Hours
                </h3>
                <div className="hours-list">
                  <div className="hours-item">
                    <span className="day">Monday - Friday</span>
                    <span className="time open">9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span className="day">Saturday</span>
                    <span className="time closed">Closed</span>
                  </div>
                  <div className="hours-item">
                    <span className="day">Sunday</span>
                    <span className="time closed">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-section">
              <div className="form-wrapper">
                <div className="form-header">
                  <h3 className="form-title">Send us a Message</h3>
                  <p className="form-subtitle">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                </div>

                {/* Success Message */}
                {success && (
                  <div className="success-message">
                    <div className="success-icon">
                      <i className="fas fa-check-circle"></i>
                    </div>
                    <div className="success-content">
                      <h4>Message Sent Successfully!</h4>
                      <p>Thank you for reaching out to us. We've received your message and will get back to you within 24 hours.</p>
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="error-message">
                    <div className="error-icon">
                      <i className="fas fa-exclamation-triangle"></i>
                    </div>
                    <div className="error-content">
                      <h4>Message Not Sent</h4>
                      <p>{error}</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">
                        Your Name <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`form-input ${fieldErrors.name ? 'error' : ''}`}
                        placeholder="Enter your full name"
                        disabled={loading}
                      />
                      {fieldErrors.name && (
                        <span className="field-error">{fieldErrors.name}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="email" className="form-label">
                        Email Address <span className="required">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`form-input ${fieldErrors.email ? 'error' : ''}`}
                        placeholder="your.email@example.com"
                        disabled={loading}
                      />
                      {fieldErrors.email && (
                        <span className="field-error">{fieldErrors.email}</span>
                      )}
                    </div>

                    <div className="form-group full-width">
                      <label htmlFor="phone" className="form-label">
                        Phone Number <span className="required">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`form-input ${fieldErrors.phone ? 'error' : ''}`}
                        placeholder="+92 XXX XXXXXXX"
                        disabled={loading}
                      />
                      {fieldErrors.phone && (
                        <span className="field-error">{fieldErrors.phone}</span>
                      )}
                    </div>

                    <div className="form-group full-width">
                      <label htmlFor="subject" className="form-label">
                        Subject <span className="required">*</span>
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className={`form-select ${fieldErrors.subject ? 'error' : ''}`}
                        disabled={loading}
                      >
                        <option value="">Select a subject</option>
                        {SUBJECT_CHOICES.map((choice) => (
                          <option key={choice.value} value={choice.value}>
                            {choice.label}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.subject && (
                        <span className="field-error">{fieldErrors.subject}</span>
                      )}
                    </div>

                    <div className="form-group full-width">
                      <label htmlFor="message" className="form-label">
                        Message <span className="required">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className={`form-textarea ${fieldErrors.message ? 'error' : ''}`}
                        placeholder="Tell us about your project, question, or how we can help you..."
                        rows={5}
                        disabled={loading}
                      />
                      {fieldErrors.message && (
                        <span className="field-error">{fieldErrors.message}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-footer">
                    <button
                      type="submit"
                      className={`submit-btn ${loading ? 'loading' : ''}`}
                      disabled={loading}
                    >
                      <i className="fas fa-paper-plane"></i>
                      Send Message
                    </button>
                    <p className="form-note">
                      We typically respond within 24 hours
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <div className="map-wrapper">
            <div className="map-header">
              <h3 className="map-title">
                <i className="fas fa-map-marked-alt"></i>
                Find Us Here
              </h3>
              <p className="map-subtitle">
                Visit our office for in-person consultations and meetings
              </p>
            </div>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.234567890123!2d73.0479!3d33.6844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDQxJzAzLjgiTiA3M8KwMDInNTIuNCJF!5e0!3m2!1sen!2spk!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SPADO Office Location"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Loading Overlay */}
      {loading && (
        <div className="loading-overlay">
          <div className="loading-content">
            <div className="circular-loader"></div>
            <p className="loading-message">Sending your message...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactPage;
