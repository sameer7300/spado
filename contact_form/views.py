from django.shortcuts import render, redirect
from django.core.mail import send_mail, BadHeaderError
from django.http import HttpResponse, JsonResponse
from django.conf import settings
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from django.middleware.csrf import get_token
from django.views.decorators.csrf import ensure_csrf_cookie, csrf_exempt
from .forms import ContactForm

@csrf_exempt
def contact_view(request):
    form = ContactForm()
    
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            name = form.cleaned_data['name']
            from_email = form.cleaned_data['email']
            phone = form.cleaned_data['phone']
            subject = form.cleaned_data['subject']
            message = form.cleaned_data['message']
            
            # Email to admin with HTML template
            try:
                admin_subject = f'New Contact Form Submission: {subject}'
                admin_html_message = render_to_string('contact_form/admin_email.html', {
                    'name': name,
                    'email': from_email,
                    'phone': phone,
                    'subject': subject,
                    'message': message,
                })
                admin_plain_message = strip_tags(admin_html_message)
                
                from django.core.mail import EmailMultiAlternatives
                admin_email = EmailMultiAlternatives(
                    admin_subject,
                    admin_plain_message,
                    settings.DEFAULT_FROM_EMAIL,
                    [settings.ADMIN_EMAIL]
                )
                admin_email.attach_alternative(admin_html_message, "text/html")
                admin_email.send()
            except BadHeaderError:
                return HttpResponse('Invalid header found.')

            # Confirmation email to user with HTML template
            try:
                user_subject = 'Thank you for contacting SPADO'
                user_html_message = render_to_string('contact_form/user_email.html', {
                    'name': name,
                })
                user_plain_message = strip_tags(user_html_message)
                
                user_email = EmailMultiAlternatives(
                    user_subject,
                    user_plain_message,
                    settings.DEFAULT_FROM_EMAIL,
                    [from_email]
                )
                user_email.attach_alternative(user_html_message, "text/html")
                user_email.send()
            except BadHeaderError:
                return HttpResponse('Invalid header found.')

            # Always return JSON response for AJAX requests
            return JsonResponse({'success': True, 'message': 'Message sent successfully!'})
    # If form is invalid, re-render the contact page with the form containing errors.
    # We also need to provide the hero context again.
    from core.models import PageHero
    hero = PageHero.objects.filter(page='contact', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Contact Us',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None,
        'form': form
    }
    return render(request, 'core/contact.html', context)

def contact_success_view(request):
    return render(request, 'contact_form/contact_success.html')

@ensure_csrf_cookie
def csrf_token_view(request):
    """Return CSRF token for frontend"""
    return JsonResponse({'csrfToken': get_token(request)})

