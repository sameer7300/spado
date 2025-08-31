import React, { useState } from 'react';
import axios from 'axios';
import './TestimonialForm.css';

interface TestimonialFormData {
  full_name: string;
  email: string;
  image: File | null;
  message: string;
  rating: number;
}

interface TestimonialFormProps {
  onSuccess?: () => void;
}

const TestimonialForm: React.FC<TestimonialFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState<TestimonialFormData>({
    full_name: '',
    email: '',
    image: null,
    message: '',
    rating: 5
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrorMessage('Image size must be less than 5MB');
        return;
      }
      
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        setErrorMessage('Please upload a valid image file (JPEG, PNG, or GIF)');
        return;
      }
      
      setFormData(prev => ({
        ...prev,
        image: file
      }));
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      setErrorMessage('');
    }
  };

  const handleRatingChange = (rating: number) => {
    setFormData(prev => ({
      ...prev,
      rating
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    
    try {
      const submitData = new FormData();
      submitData.append('full_name', formData.full_name);
      submitData.append('email', formData.email);
      submitData.append('message', formData.message);
      submitData.append('rating', formData.rating.toString());
      
      if (formData.image) {
        submitData.append('image', formData.image);
      }
      
      const response = await axios.post('/api/core/testimonials/submit/', submitData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      if (response.data.success) {
        setSubmitStatus('success');
        setFormData({
          full_name: '',
          email: '',
          image: null,
          message: '',
          rating: 5
        });
        setImagePreview(null);
        onSuccess?.();
      } else {
        setSubmitStatus('error');
        setErrorMessage(response.data.message || 'Failed to submit testimonial');
      }
    } catch (error: any) {
      setSubmitStatus('error');
      if (error.response?.data?.errors) {
        const errors = error.response.data.errors;
        const errorMessages = Object.values(errors).flat().join(', ');
        setErrorMessage(errorMessages);
      } else {
        setErrorMessage('Failed to submit testimonial. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const [hoveredRating, setHoveredRating] = useState(0);

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => {
      const starValue = index + 1;
      const isActive = starValue <= (hoveredRating || formData.rating);
      const isHovered = starValue <= hoveredRating;
      return (
        <button
          key={starValue}
          type="button"
          className={`star ${isActive ? 'active' : ''} ${isHovered ? 'hovered' : ''}`}
          onClick={() => handleRatingChange(starValue)}
          onMouseEnter={() => setHoveredRating(starValue)}
          onMouseLeave={() => setHoveredRating(0)}
          aria-label={`Rate ${starValue} star${starValue !== 1 ? 's' : ''}`}
          title={`${starValue} star${starValue !== 1 ? 's' : ''}`}
        >
          <svg className="star-svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
        </button>
      );
    });
  };

  if (submitStatus === 'success') {
    return (
      <div className="testimonial-form-container success-state">
        <div className="success-message">
          <div className="success-animation">
            <div className="success-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </div>
          </div>
          <h3>Thank you for your testimonial!</h3>
          <p>We have received your testimonial and will review it shortly. You will receive a confirmation email.</p>
          <button 
            className="btn-primary success-btn"
            onClick={() => setSubmitStatus('idle')}
          >
            <span>Submit Another Testimonial</span>
            <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
            </svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="testimonial-form-container">
      <div className="form-header">
        <div className="header-decoration"></div>
        <h2>
          <span className="header-icon">✨</span>
          Share Your Experience
        </h2>
        <p>We'd love to hear about your experience with SPADO. Your testimonial helps us improve and shows others the impact of our work.</p>
      </div>
      
      <form onSubmit={handleSubmit} className={`testimonial-form ${isSubmitting ? 'submitting' : ''}`}>
        {errorMessage && (
          <div className="error-message">
            <svg className="error-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            {errorMessage}
          </div>
        )}
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="full_name">
              <svg className="label-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
              Full Name *
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                id="full_name"
                name="full_name"
                value={formData.full_name}
                onChange={handleInputChange}
                required
                maxLength={100}
                placeholder="Enter your full name"
              />
            </div>
          </div>
        
          <div className="form-group">
            <label htmlFor="email">
              <svg className="label-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              Email Address *
            </label>
            <div className="input-wrapper">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="your.email@example.com"
              />
            </div>
          </div>
        </div>
        
        <div className="form-group image-group">
          <label htmlFor="image">
            <svg className="label-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
            </svg>
            Your Photo (Optional)
          </label>
          <div className="file-input-wrapper">
            <input
              type="file"
              id="image"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
            />
            <div className="file-input-display">
              <svg className="upload-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
              </svg>
              <span>Choose a photo or drag & drop</span>
            </div>
          </div>
          <small>Maximum file size: 5MB. Supported formats: JPEG, PNG, GIF</small>
          {imagePreview && (
            <div className="image-preview">
              <div className="preview-container">
                <img src={imagePreview} alt="Preview" />
                <button 
                  type="button" 
                  className="remove-image"
                  onClick={() => {
                    setImagePreview(null);
                    setFormData(prev => ({ ...prev, image: null }));
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="form-group rating-group">
          <label>
            <svg className="label-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            Rating *
          </label>
          <div className="rating-container">
            <div className="stars-wrapper">
              {renderStars()}
            </div>
            <div className="rating-text">
              <span className="rating-value">
                {hoveredRating || formData.rating} star{(hoveredRating || formData.rating) !== 1 ? 's' : ''}
              </span>
              {hoveredRating > 0 && (
                <span className="rating-preview">Click to rate</span>
              )}
            </div>
          </div>
        </div>
        
        <div className="form-group message-group">
          <label htmlFor="message">
            <svg className="label-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4v3c0 .6.4 1 1 1h.5c.2 0 .5-.1.7-.3L12.9 18H20c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
            </svg>
            Your Testimonial *
          </label>
          <div className="textarea-wrapper">
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              minLength={10}
              maxLength={1000}
              rows={5}
              placeholder="Tell us about your experience with SPADO..."
            />
            <div className="char-counter">
              <span className={formData.message.length > 800 ? 'warning' : ''}>
                {formData.message.length}/1000
              </span>
            </div>
          </div>
        </div>
        
        <button 
          type="submit" 
          className="btn-primary"
          disabled={isSubmitting}
        >
          <span>{isSubmitting ? 'Submitting...' : 'Submit Testimonial'}</span>
          {!isSubmitting && (
            <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          )}
          {isSubmitting && (
            <div className="loading-spinner"></div>
          )}
        </button>
      </form>
    </div>
  );
};

export default TestimonialForm;