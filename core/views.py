from django.shortcuts import render, redirect, get_object_or_404
from django.core.mail import send_mail
from django.conf import settings
from contact_form.forms import ContactForm
from .models import (
    HomeSlider,
    WelcomeTextSlider,
    WelcomeSection,
    LatestEvent,
    ThematicArea,
    Campaign,
    CampaignSection,
    PageHero,
    Mission,
    PeacebuildingPageContent,
    PeacebuildingProject,
    YouthEngagementPageContent,
    YouthEngagementProject,
    EducationPageContent,
    EducationProject,
    ArmsControlPageContent,
    EmergencyResponsePageContent,
    EmergencyResponseProject,
    ResearchAndAnalysisPageContent,
    ResearchPublication,
    Publication,
    BlogCategory,
    BlogPost
)

def index(request):
    sliders = HomeSlider.objects.filter(is_active=True)
    welcome_text_sliders = WelcomeTextSlider.objects.filter(is_active=True)
    welcome_section = WelcomeSection.objects.filter(is_active=True).first()
    latest_events = LatestEvent.objects.filter(is_active=True)
    thematic_areas = ThematicArea.objects.filter(is_active=True)
    campaign_section = CampaignSection.objects.filter(is_active=True).first()
    campaigns = Campaign.objects.filter(is_active=True)

    context = {
        'sliders': sliders,
        'welcome_text_sliders': welcome_text_sliders,
        'welcome_section': welcome_section,
        'latest_events': latest_events,
        'thematic_areas': thematic_areas,
        'campaign_section': campaign_section,
        'campaigns': campaigns,
    }
    return render(request, 'core/index.html', context)

def about(request):
    hero = PageHero.objects.filter(page='about', is_active=True).first()
    mission = Mission.objects.filter(is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'About Us',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None,
        'mission': mission
    }
    return render(request, 'core/about.html', context)


def peacebuilding(request):
    hero = PageHero.objects.filter(page='peacebuilding', is_active=True).first()
    page_content = PeacebuildingPageContent.objects.filter(is_active=True).first()
    projects = PeacebuildingProject.objects.filter(is_active=True)
    context = {
        'hero_title': hero.title if hero else 'Peacebuilding',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None,
        'page_content': page_content,
        'projects': projects
    }
    return render(request, 'core/peacebuilding.html', context)


def youth_engagement(request):
    hero = PageHero.objects.filter(page='youth_engagement', is_active=True).first()
    page_content = YouthEngagementPageContent.objects.filter(is_active=True).first()
    projects = YouthEngagementProject.objects.filter(is_active=True)
    context = {
        'hero_title': hero.title if hero else 'Youth Engagement',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None,
        'page_content': page_content,
        'projects': projects
    }
    return render(request, 'core/youth_engagement.html', context)


def education(request):
    hero = PageHero.objects.filter(page='education', is_active=True).first()
    page_content = EducationPageContent.objects.filter(is_active=True).first()
    projects = EducationProject.objects.filter(is_active=True)
    context = {
        'hero_title': hero.title if hero else 'Education',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None,
        'page_content': page_content,
        'projects': projects
    }
    return render(request, 'core/education.html', context)


def good_governance(request):
    hero = PageHero.objects.filter(page='good_governance', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Good Governance',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/good_governance.html', context)


def arms_control(request):
    hero = PageHero.objects.filter(page='arms_control', is_active=True).first()
    page_content = ArmsControlPageContent.objects.filter(is_active=True).first()
    cards = ArmsControlCard.objects.filter(is_active=True)
    context = {
        'hero_title': hero.title if hero else 'Arms Control & Disarmament',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None,
        'page_content': page_content,
        'cards': cards
    }
    return render(request, 'core/arms_control.html', context)


def emergency_response(request):
    hero = PageHero.objects.filter(page='emergency_response', is_active=True).first()
    page_content = EmergencyResponsePageContent.objects.filter(is_active=True).first()
    projects = EmergencyResponseProject.objects.filter(is_active=True)
    context = {
        'hero_title': hero.title if hero else 'Emergency Response',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None,
        'page_content': page_content,
        'projects': projects
    }
    return render(request, 'core/emergency_response.html', context)


def poverty_reduction(request):
    hero = PageHero.objects.filter(page='poverty_reduction', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Poverty Reduction',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/poverty_reduction.html', context)


def empowering(request):
    hero = PageHero.objects.filter(page='empowering_civil_societies', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Empowering Civil Societies',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/empowering_civil_societies.html', context)


def research(request):
    hero = PageHero.objects.filter(page='research', is_active=True).first()
    page_content = ResearchAndAnalysisPageContent.objects.filter(is_active=True).first()
    publications = ResearchPublication.objects.filter(is_active=True)
    context = {
        'hero_title': hero.title if hero else 'Research And Analysis',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None,
        'page_content': page_content,
        'publications': publications
    }
    return render(request, 'core/research_and_analysis.html', context)


def publications(request):
    hero = PageHero.objects.filter(page='publications', is_active=True).first()
    publications = Publication.objects.filter(is_active=True)
    context = {
        'hero_title': hero.title if hero else 'Publications',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None,
        'publications': publications
    }
    return render(request, 'core/publications.html', context)


def stop_killer_robots(request):
    hero = PageHero.objects.filter(page='stop_killer_robots', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Stop Killer Robots',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/stop_killer_robots.html', context)


def international_campaign_to_ban_landmines(request):
    hero = PageHero.objects.filter(page='international_campaign_to_ban_landmines', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'International Campaign to Ban Landmines',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/international_campaign_to_ban_landmines.html', context)


def international_action_on_small_arms(request):
    hero = PageHero.objects.filter(page='international_action_on_small_arms', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'International Action on Small Arms',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/international_action_on_small_arms.html', context)


def news(request):
    hero = PageHero.objects.filter(page='news', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'News Updates',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/news.html', context)


def blog(request):
    hero = PageHero.objects.filter(page='blog', is_active=True).first()
    posts = BlogPost.objects.filter(is_published=True).order_by('-created_at')
    context = {
        'hero_title': hero.title if hero else 'Blog',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None,
        'posts': posts
    }
    return render(request, 'core/blog.html', context)


def blog_detail(request, slug):
    post = get_object_or_404(BlogPost, slug=slug, is_published=True)
    hero = PageHero.objects.filter(page='blog', is_active=True).first()
    context = {
        'hero_title': post.title,
        'hero_image_url': post.featured_image.url if post.featured_image else (hero.background_image.url if hero and hero.background_image else None),
        'post': post
    }
    return render(request, 'core/blog_detail.html', context)


def contact(request):
    hero = PageHero.objects.filter(page='contact', is_active=True).first()
    form = ContactForm()
    context = {
        'hero_title': hero.title if hero else 'Contact Us',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None,
        'form': form
    }
    return render(request, 'core/contact.html', context)


def armed_violence(request):
    hero = PageHero.objects.filter(page='armed_violence', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Armed Violence',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/armed_violence.html', context)


def capacity_building(request):
    hero = PageHero.objects.filter(page='capacity_building', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Capacity Building',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/capacity_building.html', context)


def civil_society(request):
    hero = PageHero.objects.filter(page='civil_society', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Civil Society',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/civil_society.html', context)


def dialogue_initiative(request):
    hero = PageHero.objects.filter(page='dialogue_initiative', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Dialogue Initiative',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/dialogue_initiative.html', context)


def disaster_preparedness(request):
    hero = PageHero.objects.filter(page='disaster_preparedness', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Disaster Preparedness',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/disaster_preparedness.html', context)


def dispute_resolution(request):
    hero = PageHero.objects.filter(page='dispute_resolution', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Dispute Resolution',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/dispute_resolution.html', context)


def drivers_of_violence(request):
    hero = PageHero.objects.filter(page='drivers_of_violence', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Drivers of Violence',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/drivers_of_violence.html', context)


def earthquake(request):
    hero = PageHero.objects.filter(page='earthquake', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Earthquake',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/earthquake.html', context)


def identifying_barriers(request):
    hero = PageHero.objects.filter(page='identifying_barriers', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Identifying Barriers',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/identifying_barriers.html', context)


def improved_governance(request):
    hero = PageHero.objects.filter(page='improved_governance', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Improved Governance',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/improved_governance.html', context)


def managing_community(request):
    hero = PageHero.objects.filter(page='managing_community', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Managing Community Based Conflicts',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/managing_community.html', context)


def mine_risk_education(request):
    hero = PageHero.objects.filter(page='mine_risk_education', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Mine Risk Education',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/mine_risk_education.html', context)


def pak_afg_youth_engagement(request):
    hero = PageHero.objects.filter(page='pak_afg_youth_engagement', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Pakistan-Afghanistan Youth Engagement for Peace',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/pak_afg_youth_engagement.html', context)


def peaceful_karachi(request):
    hero = PageHero.objects.filter(page='peaceful_karachi', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Safer Communities for Peaceful Karachi',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/peaceful_karachi.html', context)


def poetry_for_peace(request):
    hero = PageHero.objects.filter(page='poetry_for_peace', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Poetry for Peace',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/poetry_for_peace.html', context)


def primary_education(request):
    hero = PageHero.objects.filter(page='primary_education', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Primary Education',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/primary_education.html', context)


def promoting_community(request):
    hero = PageHero.objects.filter(page='promoting_community', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Promoting Community Based Dispute Resolution',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/promoting_community.html', context)


def promoting_peace_madaris(request):
    hero = PageHero.objects.filter(page='promoting_peace_madaris', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Promoting Peace and Tolerance through Madaris Youth',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/promoting_peace_madaris.html', context)


def protection_of_children(request):
    hero = PageHero.objects.filter(page='protection_of_children', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Protection of Children',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/protection_of_children.html', context)


def relief_and_development(request):
    hero = PageHero.objects.filter(page='relief_and_development', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Relief and Development',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/relief_and_development.html', context)


def relief_rehabilitation(request):
    hero = PageHero.objects.filter(page='relief_rehabilitation', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Relief and Rehabilitation',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/relief_rehabilitation.html', context)


def school_project(request):
    hero = PageHero.objects.filter(page='school_project', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'School Project',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/school_project.html', context)


def youth_centers(request):
    hero = PageHero.objects.filter(page='youth_centers', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Youth Centers',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/youth_centers.html', context)


def youth_engagement_bahawalpur(request):
    hero = PageHero.objects.filter(page='youth_engagement_bahawalpur', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Youth Engagement Bahawalpur',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/youth_engagement_bahawalpur.html', context)


def livelihood_support(request):
    return render(request, 'core/livelihood_support.html')


def visit_to_kabul(request):
    return render(request, 'core/visit_to_kabul.html')


def youth_for_peace(request):
    return render(request, 'core/youth_for_peace.html')


def youth_centers(request):
    hero = PageHero.objects.filter(page='youth_centers', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Youth Centers',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/youth_centers.html', context)


def study_of_conflict(request):
    return render(request, 'core/study_of_conflict.html')


def crimes_small_arms_peshawar(request):
    return render(request, 'core/crimes_small_arms_peshawar.html')

def landmines_and_explosive(request):
    return render(request, 'core/landmines_and_explosive.html')

def light_weapons(request):
    hero = PageHero.objects.filter(page='light_weapons', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Research on Small Arms and Light Weapons',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/light_weapons.html', context)

def armed_violence_and_disability(request):
    hero = PageHero.objects.filter(page='armed_violence_and_disability', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Armed Violence and Disability Research',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/armed_violence_and_disability.html', context)

def armed_violence_and_development(request):
    hero = PageHero.objects.filter(page='armed_violence_and_development', is_active=True).first()
    context = {
        'hero_title': hero.title if hero else 'Armed Violence and Development',
        'hero_image_url': hero.background_image.url if hero and hero.background_image else None
    }
    return render(request, 'core/armed_violence_and_development.html', context)


