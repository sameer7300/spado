from rest_framework import serializers
from .models import Testimonial


class TestimonialSerializer(serializers.ModelSerializer):
    star_rating_display = serializers.ReadOnlyField()
    image_url = serializers.SerializerMethodField()
    
    class Meta:
        model = Testimonial
        fields = [
            'id', 'full_name', 'message', 'rating', 'star_rating_display',
            'image_url', 'is_featured', 'submitted_at'
        ]
    
    def get_image_url(self, obj):
        if obj.image:
            return obj.image.url
        return None


class TestimonialSubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = ['full_name', 'email', 'image', 'message', 'rating']
    
    def validate_message(self, value):
        if value and len(value) < 10:
            raise serializers.ValidationError("Please provide a more detailed testimonial (at least 10 characters).")
        return value
    
    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError("Rating must be between 1 and 5.")
        return value
