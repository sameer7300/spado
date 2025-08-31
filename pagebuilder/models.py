from django.db import models
from django.contrib.auth.models import User
from django.core.validators import RegexValidator
from django.utils.text import slugify
import json


class Page(models.Model):
    """Page model representing a buildable page"""
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200, unique=True, validators=[
        RegexValidator(
            regex='^[a-z0-9-]+$',
            message='Slug must contain only lowercase letters, numbers, and hyphens'
        )
    ])
    seo_title = models.CharField(max_length=60, blank=True)
    meta_description = models.TextField(max_length=160, blank=True)
    og_image = models.ImageField(upload_to='pagebuilder/og/', blank=True, null=True)
    
    published_version = models.IntegerField(null=True, blank=True)
    
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='pages_created')
    updated_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='pages_updated')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-updated_at']
        permissions = [
            ("publish_page", "Can publish pages"),
            ("use_builder", "Can use page builder"),
        ]
    
    def __str__(self):
        return self.title
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)
    
    def get_published_version(self):
        """Get the published version object"""
        if self.published_version:
            return self.versions.filter(version=self.published_version).first()
        return None
    
    def get_latest_draft(self):
        """Get the latest draft version"""
        return self.versions.filter(status='draft').order_by('-version').first()


class PageVersion(models.Model):
    """Version of a page with schema and status"""
    STATUS_CHOICES = [
        ('draft', 'Draft'),
        ('published', 'Published'),
        ('archived', 'Archived'),
    ]
    
    page = models.ForeignKey(Page, on_delete=models.CASCADE, related_name='versions')
    version = models.IntegerField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft')
    schema = models.JSONField(default=dict, blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    
    class Meta:
        ordering = ['-version']
        unique_together = ['page', 'version']
    
    def __str__(self):
        return f"{self.page.title} - v{self.version} ({self.status})"
    
    def save(self, *args, **kwargs):
        if not self.version:
            # Auto-increment version number
            last_version = PageVersion.objects.filter(page=self.page).order_by('-version').first()
            self.version = (last_version.version + 1) if last_version else 1
        super().save(*args, **kwargs)
    
    def publish(self):
        """Publish this version"""
        # Archive previous published version
        PageVersion.objects.filter(page=self.page, status='published').update(status='archived')
        
        # Set this as published
        self.status = 'published'
        self.save()
        
        # Update page's published version
        self.page.published_version = self.version
        self.page.save()
        
        # Keep only last 10 versions
        old_versions = PageVersion.objects.filter(page=self.page).order_by('-version')[10:]
        for version in old_versions:
            if version.status != 'published':
                version.delete()


class MediaAsset(models.Model):
    """Media assets for the page builder"""
    file = models.FileField(upload_to='pagebuilder/media/')
    file_type = models.CharField(max_length=50, default='image')
    alt_text = models.CharField(max_length=255, blank=True)
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.file.name or f"Media {self.id}"
