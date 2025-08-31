from django.contrib import admin
from django.utils.html import format_html
from django.utils import timezone
from .models import Testimonial


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = [
        'full_name', 'email', 'rating', 'status', 'is_featured', 
        'display_order', 'submitted_at', 'reviewed_at', 'reviewed_by'
    ]
    list_filter = ['status', 'rating', 'is_featured', 'submitted_at']
    search_fields = ['full_name', 'email', 'message']
    list_editable = ['status', 'is_featured', 'display_order']
    readonly_fields = ['submitted_at', 'reviewed_at', 'star_rating_display']
    ordering = ['-submitted_at']
    
    fieldsets = (
        ('Personal Information', {
            'fields': ('full_name', 'email', 'image')
        }),
        ('Testimonial Content', {
            'fields': ('message', 'rating', 'star_rating_display')
        }),
        ('Review Status', {
            'fields': ('status', 'reviewed_by', 'reviewed_at')
        }),
        ('Display Settings', {
            'fields': ('is_featured', 'display_order')
        }),
        ('Timestamps', {
            'fields': ('submitted_at',),
            'classes': ('collapse',)
        }),
    )
    
    def rating_stars(self, obj):
        """Display rating as stars in admin list"""
        stars = '★' * obj.rating + '☆' * (5 - obj.rating)
        return format_html(
            '<span style="color: #ffa500; font-size: 16px;">{}</span>',
            stars
        )
    rating_stars.short_description = 'Rating'
    
    def save_model(self, request, obj, form, change):
        """Override save to track who reviewed the testimonial"""
        if change and 'status' in form.changed_data:
            if obj.status in ['approved', 'rejected']:
                obj.reviewed_by = request.user.username
                obj.reviewed_at = timezone.now()
        super().save_model(request, obj, form, change)
    
    actions = ['approve_testimonials', 'reject_testimonials', 'feature_testimonials']
    
    def approve_testimonials(self, request, queryset):
        """Bulk approve testimonials"""
        updated = 0
        for testimonial in queryset.filter(status='pending'):
            testimonial.status = 'approved'
            testimonial.reviewed_by = request.user.username
            testimonial.reviewed_at = timezone.now()
            testimonial.save()
            updated += 1
        
        self.message_user(
            request,
            f'{updated} testimonial(s) were successfully approved.'
        )
    approve_testimonials.short_description = "Approve selected testimonials"
    
    def reject_testimonials(self, request, queryset):
        """Bulk reject testimonials"""
        updated = 0
        for testimonial in queryset.filter(status='pending'):
            testimonial.status = 'rejected'
            testimonial.reviewed_by = request.user.username
            testimonial.reviewed_at = timezone.now()
            testimonial.save()
            updated += 1
        
        self.message_user(
            request,
            f'{updated} testimonial(s) were successfully rejected.'
        )
    reject_testimonials.short_description = "Reject selected testimonials"
    
    def feature_testimonials(self, request, queryset):
        """Mark testimonials as featured"""
        updated = queryset.update(is_featured=True)
        self.message_user(
            request,
            f'{updated} testimonial(s) were marked as featured.'
        )
    feature_testimonials.short_description = "Mark as featured"
