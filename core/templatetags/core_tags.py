from django import template
from django.urls import reverse, NoReverseMatch

register = template.Library()

@register.simple_tag
def smart_url(link):
    if not link:
        return "#"
    if link.startswith('http://') or link.startswith('https://') or link.startswith('/'):
        return link
    try:
        return reverse(link)
    except NoReverseMatch:
        return "#"  # Return a safe URL if reverse fails
