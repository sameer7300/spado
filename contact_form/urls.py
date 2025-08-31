from django.urls import path
from . import views

urlpatterns = [
    path('contact-form/', views.contact_view, name='contact_form'),
    path('contact-form/success/', views.contact_success_view, name='contact_success'),
    path('csrf-token/', views.csrf_token_view, name='csrf_token'),
]
