from django.shortcuts import render, redirect
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.contrib import messages
from django.core.paginator import Paginator
from .models import Testimonial
from .forms import TestimonialForm
import json


def testimonial_form_view(request):
    """Display testimonial submission form"""
    if request.method == 'POST':
        form = TestimonialForm(request.POST, request.FILES)
        if form.is_valid():
            testimonial = form.save()
            
            # Return JSON response for AJAX requests
            if request.headers.get('Content-Type') == 'application/json' or request.headers.get('X-Requested-With') == 'XMLHttpRequest':
                return JsonResponse({
                    'success': True,
                    'message': 'Thank you for your testimonial! We have received it and will review it shortly. You will receive a confirmation email.'
                })
            
            # For regular form submission
            messages.success(request, 'Thank you for your testimonial! We have received it and will review it shortly.')
            return redirect('testimonial_success')
        else:
            # Return JSON response with errors for AJAX requests
            if request.headers.get('Content-Type') == 'application/json' or request.headers.get('X-Requested-With') == 'XMLHttpRequest':
                return JsonResponse({
                    'success': False,
                    'errors': form.errors
                })
    else:
        form = TestimonialForm()
    
    context = {
        'form': form,
        'page_title': 'Share Your Testimonial'
    }
    return render(request, 'testimonials/testimonial_form.html', context)


@csrf_exempt
@require_http_methods(["POST"])
def testimonial_api_submit(request):
    """API endpoint for testimonial submission"""
    try:
        # Handle JSON data
        if request.content_type == 'application/json':
            data = json.loads(request.body)
            form = TestimonialForm(data)
        else:
            # Handle form data
            form = TestimonialForm(request.POST, request.FILES)
        
        if form.is_valid():
            testimonial = form.save()
            return JsonResponse({
                'success': True,
                'message': 'Thank you for your testimonial! We have received it and will review it shortly. You will receive a confirmation email.',
                'testimonial_id': testimonial.id
            })
        else:
            return JsonResponse({
                'success': False,
                'errors': form.errors
            }, status=400)
    
    except json.JSONDecodeError:
        return JsonResponse({
            'success': False,
            'error': 'Invalid JSON data'
        }, status=400)
    except Exception as e:
        return JsonResponse({
            'success': False,
            'error': str(e)
        }, status=500)


def testimonial_success_view(request):
    """Success page after testimonial submission"""
    return render(request, 'testimonials/testimonial_success.html', {
        'page_title': 'Testimonial Submitted'
    })


def testimonials_list_view(request):
    """Display approved testimonials"""
    testimonials = Testimonial.objects.filter(status='approved')
    
    # Pagination
    paginator = Paginator(testimonials, 12)  # Show 12 testimonials per page
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    
    context = {
        'testimonials': page_obj,
        'page_title': 'What People Say About Us'
    }
    return render(request, 'testimonials/testimonials_list.html', context)


def testimonials_api_list(request):
    """API endpoint to get approved testimonials"""
    testimonials = Testimonial.objects.filter(status='approved')
    
    # Optional filtering
    featured_only = request.GET.get('featured', '').lower() == 'true'
    if featured_only:
        testimonials = testimonials.filter(is_featured=True)
    
    # Limit results
    limit = request.GET.get('limit')
    if limit:
        try:
            limit = int(limit)
            testimonials = testimonials[:limit]
        except ValueError:
            pass
    
    testimonials_data = []
    for testimonial in testimonials:
        testimonials_data.append({
            'id': testimonial.id,
            'full_name': testimonial.full_name,
            'message': testimonial.message,
            'rating': testimonial.rating,
            'star_rating_display': testimonial.star_rating_display,
            'image': testimonial.image.url if testimonial.image else None,
            'is_featured': testimonial.is_featured,
            'submitted_at': testimonial.submitted_at.isoformat()
        })
    
    return JsonResponse({
        'success': True,
        'testimonials': testimonials_data,
        'count': len(testimonials_data)
    })
