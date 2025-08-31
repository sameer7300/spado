from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Testimonial
from .serializers import TestimonialSerializer, TestimonialSubmissionSerializer


class TestimonialViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet for approved testimonials"""
    queryset = Testimonial.objects.filter(status='approved')
    serializer_class = TestimonialSerializer
    
    def get_queryset(self):
        queryset = super().get_queryset()
        
        # Filter by featured if requested
        featured_only = self.request.query_params.get('featured', '').lower() == 'true'
        if featured_only:
            queryset = queryset.filter(is_featured=True)
        
        return queryset
    
    @action(detail=False, methods=['post'])
    def submit(self, request):
        """Submit a new testimonial"""
        serializer = TestimonialSubmissionSerializer(data=request.data)
        if serializer.is_valid():
            testimonial = serializer.save()
            return Response({
                'success': True,
                'message': 'Thank you for your testimonial! We have received it and will review it shortly. You will receive a confirmation email.',
                'testimonial_id': testimonial.id
            }, status=status.HTTP_201_CREATED)
        
        return Response({
            'success': False,
            'errors': serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
