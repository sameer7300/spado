from .models import PageHero, NavigationItem

def hero_context(request):
    if request.resolver_match:
        url_name = request.resolver_match.url_name
        try:
            hero = PageHero.objects.get(page=url_name, is_active=True)
            return {'page_hero': hero}
        except PageHero.DoesNotExist:
            pass
    return {}

def navigation_context(request):
    """
    Context processor to make navigation items available to all templates
    """
    navigation_items = NavigationItem.objects.filter(is_active=True).prefetch_related(
        'sub_items'
    ).order_by('order', 'title')
    
    return {
        'navigation_items': navigation_items
    }
