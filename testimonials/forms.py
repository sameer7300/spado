from django import forms
from .models import Testimonial


class TestimonialForm(forms.ModelForm):
    class Meta:
        model = Testimonial
        fields = ['full_name', 'email', 'image', 'message', 'rating']
        widgets = {
            'full_name': forms.TextInput(attrs={
                'class': 'form-control',
                'placeholder': 'Enter your full name',
                'required': True
            }),
            'email': forms.EmailInput(attrs={
                'class': 'form-control',
                'placeholder': 'Enter your email address',
                'required': True
            }),
            'image': forms.FileInput(attrs={
                'class': 'form-control',
                'accept': 'image/*'
            }),
            'message': forms.Textarea(attrs={
                'class': 'form-control',
                'placeholder': 'Share your experience with SPADO...',
                'rows': 5,
                'required': True
            }),
            'rating': forms.Select(attrs={
                'class': 'form-control',
                'required': True
            })
        }
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['rating'].empty_label = "Select your rating"
        
        # Add help text
        self.fields['full_name'].help_text = "Your name as you'd like it to appear"
        self.fields['email'].help_text = "We'll send you updates about your testimonial"
        self.fields['image'].help_text = "Optional: Upload your photo (JPG, PNG, max 5MB)"
        self.fields['message'].help_text = "Tell us about your experience with SPADO"
        self.fields['rating'].help_text = "Rate your overall experience"
    
    def clean_image(self):
        image = self.cleaned_data.get('image')
        if image:
            # Check file size (5MB limit)
            if image.size > 5 * 1024 * 1024:
                raise forms.ValidationError("Image file too large. Please keep it under 5MB.")
            
            # Check file type
            if not image.content_type.startswith('image/'):
                raise forms.ValidationError("Please upload a valid image file.")
        
        return image
    
    def clean_message(self):
        message = self.cleaned_data.get('message')
        if message and len(message) < 10:
            raise forms.ValidationError("Please provide a more detailed testimonial (at least 10 characters).")
        return message
