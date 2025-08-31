#!/usr/bin/env python
import os
import sys
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'spado_project.settings')
django.setup()

from core.models import NavigationItem, SubNavigationItem

def populate_navigation():
    # Clear existing navigation items
    NavigationItem.objects.all().delete()
    
    # Create main navigation items
    home = NavigationItem.objects.create(
        title='Home',
        url='/',
        order=1,
        is_active=True
    )
    
    about = NavigationItem.objects.create(
        title='About Us',
        url='/about-us/',
        order=2,
        is_active=True
    )
    
    thematic = NavigationItem.objects.create(
        title='Thematic Areas',
        url='#',
        order=3,
        is_active=True
    )
    
    publications = NavigationItem.objects.create(
        title='Publications',
        url='/publications/',
        order=4,
        is_active=True
    )
    
    campaigns = NavigationItem.objects.create(
        title='Campaigns',
        url='#',
        order=5,
        is_active=True
    )
    
    blog = NavigationItem.objects.create(
        title='Blog',
        url='/blog/',
        order=6,
        is_active=True
    )
    
    news = NavigationItem.objects.create(
        title='News',
        url='/news-updates/',
        order=7,
        is_active=True
    )
    
    contact = NavigationItem.objects.create(
        title='Contact',
        url='/contact-us/',
        order=8,
        is_active=True
    )
    
    # Create sub-navigation items for Thematic Areas
    thematic_items = [
        ('Peacebuilding', '/thematic-areas/peacebuilding/', 1),
        ('Youth Engagement', '/thematic-areas/youth-engagement/', 2),
        ('Education', '/thematic-areas/education/', 3),
        ('Good Governance', '/thematic-areas/good-governance/', 4),
        ('Arms Control & Disarmament', '/thematic-areas/arms-control-and-disarmanent/', 5),
        ('Emergency Response', '/thematic-areas/emergency-response/', 6),
        ('Poverty Reduction', '/thematic-areas/poverty-reduction/', 7),
        ('Empowering Civil Societies', '/thematic-areas/empowering-civil-societies/', 8),
        ('Research And Analysis', '/thematic-areas/research-and-analysis/', 9),
    ]
    
    for title, url, order in thematic_items:
        SubNavigationItem.objects.create(
            parent=thematic,
            title=title,
            url=url,
            order=order,
            is_active=True
        )
    
    # Create sub-navigation items for Campaigns
    campaign_items = [
        ('Stop Killer Robots', '/campaigns/stop-killer-robots/', 1),
        ('International Campaign To Ban Landmines', '/campaigns/international-campaign-to-ban-landmines/', 2),
        ('International Action Network on Small Arms', '/campaigns/international-action-on-small-arms/', 3),
    ]
    
    for title, url, order in campaign_items:
        SubNavigationItem.objects.create(
            parent=campaigns,
            title=title,
            url=url,
            order=order,
            is_active=True
        )
    
    print("Navigation items populated successfully!")
    print(f"Created {NavigationItem.objects.count()} main navigation items")
    print(f"Created {SubNavigationItem.objects.count()} sub-navigation items")

if __name__ == '__main__':
    populate_navigation()
