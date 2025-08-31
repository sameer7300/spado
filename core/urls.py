from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('about-us/', views.about, name='about'),

    # Thematic Areas
    path('thematic-areas/peacebuilding/', views.peacebuilding, name='peacebuilding'),
    path('thematic-areas/youth-engagement/', views.youth_engagement, name='youth_engagement'),
    path('thematic-areas/education/', views.education, name='education'),
    path('thematic-areas/good-governance/', views.good_governance, name='good_governance'),
    path('thematic-areas/arms-control-and-disarmanent/', views.arms_control, name='arms_control'),
    path('thematic-areas/emergency-response/', views.emergency_response, name='emergency_response'),
    path('thematic-areas/poverty-reduction/', views.poverty_reduction, name='poverty_reduction'),
    path('thematic-areas/empowering-civil-societies/', views.empowering, name='empowering'),
    path('thematic-areas/research-and-analysis/', views.research, name='research'),
    path('thematic-areas/armed-violence/', views.armed_violence, name='armed_violence'),
    path('thematic-areas/capacity-building/', views.capacity_building, name='capacity_building'),
    path('thematic-areas/civil-society/', views.civil_society, name='civil_society'),

    # Publications
    path('publications/', views.publications, name='publications'),

    # Campaigns
    path('campaigns/stop-killer-robots/', views.stop_killer_robots, name='stop_killer_robots'),
    path('campaigns/international-campaign-to-ban-landmines/', views.international_campaign_to_ban_landmines, name='international_campaign_to_ban_landmines'),
    path('campaigns/international-action-on-small-arms/', views.international_action_on_small_arms, name='international_action_on_small_arms'),

    # Projects and Initiatives
    path('projects/dialogue-initiative/', views.dialogue_initiative, name='dialogue_initiative'),
    path('projects/disaster-preparedness/', views.disaster_preparedness, name='disaster_preparedness'),
    path('projects/dispute-resolution/', views.dispute_resolution, name='dispute_resolution'),
    path('projects/drivers-of-violence/', views.drivers_of_violence, name='drivers_of_violence'),
    path('projects/earthquake/', views.earthquake, name='earthquake'),
    path('projects/identifying-barriers/', views.identifying_barriers, name='identifying_barriers'),
    path('projects/improved-governance/', views.improved_governance, name='improved_governance'),
    path('projects/managing-community/', views.managing_community, name='managing_community'),
    path('projects/mine-risk-education/', views.mine_risk_education, name='mine_risk_education'),
    path('projects/pak-afg-youth-engagement/', views.pak_afg_youth_engagement, name='pak_afg_youth_engagement'),
    path('projects/peaceful-karachi/', views.peaceful_karachi, name='peaceful_karachi'),
    path('projects/poetry-for-peace/', views.poetry_for_peace, name='poetry_for_peace'),
    path('projects/primary-education/', views.primary_education, name='primary_education'),
    path('projects/promoting-community/', views.promoting_community, name='promoting_community'),
    path('projects/promoting-peace-madaris/', views.promoting_peace_madaris, name='promoting_peace_madaris'),
    path('projects/protection-of-children/', views.protection_of_children, name='protection_of_children'),
    path('projects/relief-and-development/', views.relief_and_development, name='relief_and_development'),
    path('projects/relief-rehabilitation/', views.relief_rehabilitation, name='relief_rehabilitation'),
    path('projects/school-project/', views.school_project, name='school_project'),
    path('projects/youth-centers/', views.youth_centers, name='youth_centers'),
    path('projects/youth-engagement-bahawalpur/', views.youth_engagement_bahawalpur, name='youth_engagement_bahawalpur'),
    path('projects/youth-for-peace/', views.youth_for_peace, name='youth_for_peace'),
    path('projects/livelihood-support/', views.livelihood_support, name='livelihood_support'),
    path('projects/visit-to-kabul/', views.visit_to_kabul, name='visit_to_kabul'),

    # Research Projects
    path('research/study-of-conflict/', views.study_of_conflict, name='study_of_conflict'),
    path('research/crimes-small-arms-peshawar/', views.crimes_small_arms_peshawar, name='crimes_small_arms_peshawar'),
    path('research/landmines-and-explosive/', views.landmines_and_explosive, name='landmines_and_explosive'),
    path('research/light-weapons/', views.light_weapons, name='light_weapons'),
    path('research/armed-violence-and-disability/', views.armed_violence_and_disability, name='armed_violence_and_disability'),
    path('research/armed-violence-and-development/', views.armed_violence_and_development, name='armed_violence_and_development'),

    # Other
    path('news-updates/', views.news, name='news'),
    path('blog/', views.blog, name='blog'),
    path('blog/<slug:slug>/', views.blog_detail, name='blog_detail'),
    path('contact-us/', views.contact, name='contact'),
]
