from django.urls import path
from . import views

urlpatterns = [
    # Web views
    path('submit/', views.testimonial_form_view, name='testimonial_form'),
    path('success/', views.testimonial_success_view, name='testimonial_success'),
    path('list/', views.testimonials_list_view, name='testimonials_list'),
    
    # API endpoints
    path('api/submit/', views.testimonial_api_submit, name='testimonial_api_submit'),
    path('api/list/', views.testimonials_api_list, name='testimonials_api_list'),
]
