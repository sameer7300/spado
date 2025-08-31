from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from django.utils import timezone
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from django.conf import settings


class Testimonial(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending Review'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]
    
    RATING_CHOICES = [
        (1, '1 Star'),
        (2, '2 Stars'),
        (3, '3 Stars'),
        (4, '4 Stars'),
        (5, '5 Stars'),
    ]
    
    # User Information
    full_name = models.CharField(max_length=100, help_text="Full name of the person giving testimonial")
    email = models.EmailField(help_text="Email address for notifications")
    image = models.ImageField(upload_to='testimonials/', help_text="Photo of the person", blank=True, null=True)
    
    # Testimonial Content
    message = models.TextField(help_text="Testimonial message")
    rating = models.IntegerField(
        choices=RATING_CHOICES,
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        help_text="Rating from 1 to 5 stars"
    )
    
    # Status and Metadata
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    submitted_at = models.DateTimeField(auto_now_add=True)
    reviewed_at = models.DateTimeField(null=True, blank=True)
    reviewed_by = models.CharField(max_length=100, blank=True, help_text="Admin who reviewed this testimonial")
    
    # Display settings
    is_featured = models.BooleanField(default=False, help_text="Show this testimonial prominently")
    display_order = models.PositiveIntegerField(default=0, help_text="Order for displaying testimonials")
    
    class Meta:
        ordering = ['-is_featured', 'display_order', '-submitted_at']
        verbose_name = "Testimonial"
        verbose_name_plural = "Testimonials"
    
    def __str__(self):
        return f"{self.full_name} - {self.get_rating_display()} ({self.status})"
    
    def save(self, *args, **kwargs):
        # Check if status changed to approved or rejected
        if self.pk:
            old_testimonial = Testimonial.objects.get(pk=self.pk)
            if old_testimonial.status == 'pending' and self.status in ['approved', 'rejected']:
                self.reviewed_at = timezone.now()
                # Send approval/rejection email after save
                super().save(*args, **kwargs)
                self.send_status_notification_email()
                return
        
        # Send submission confirmation email for new testimonials
        is_new = not self.pk
        super().save(*args, **kwargs)
        
        if is_new:
            self.send_submission_confirmation_email()
    
    def send_submission_confirmation_email(self):
        """Send confirmation email when testimonial is submitted"""
        try:
            subject = 'Thank you for your testimonial - SPADO'
            html_message = render_to_string('testimonials/emails/submission_confirmation.html', {
                'full_name': self.full_name,
                'rating': self.rating,
                'message': self.message,
            })
            plain_message = strip_tags(html_message)
            
            email = EmailMultiAlternatives(
                subject,
                plain_message,
                settings.DEFAULT_FROM_EMAIL,
                [self.email]
            )
            email.attach_alternative(html_message, "text/html")
            email.send()
        except Exception as e:
            print(f"Error sending submission confirmation email: {e}")
    
    def send_status_notification_email(self):
        """Send email when testimonial status changes"""
        try:
            if self.status == 'approved':
                subject = 'Your testimonial has been approved - SPADO'
                template = 'testimonials/emails/approval_notification.html'
            elif self.status == 'rejected':
                subject = 'Update on your testimonial - SPADO'
                template = 'testimonials/emails/rejection_notification.html'
            else:
                return
            
            html_message = render_to_string(template, {
                'full_name': self.full_name,
                'rating': self.rating,
                'message': self.message,
            })
            plain_message = strip_tags(html_message)
            
            email = EmailMultiAlternatives(
                subject,
                plain_message,
                settings.DEFAULT_FROM_EMAIL,
                [self.email]
            )
            email.attach_alternative(html_message, "text/html")
            email.send()
        except Exception as e:
            print(f"Error sending status notification email: {e}")
    
    @property
    def star_rating_display(self):
        """Return star rating as string for display"""
        return '★' * self.rating + '☆' * (5 - self.rating)
