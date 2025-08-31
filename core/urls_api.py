from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .api import (
    NavigationItemViewSet, HomeSliderViewSet, WelcomeSectionViewSet,
    LatestEventViewSet, ThematicAreaViewSet, CampaignViewSet, PageHeroViewSet,
    MissionViewSet, PublicationViewSet, BlogPostViewSet,
    PeacebuildingPageContentViewSet, PeacebuildingProjectViewSet,
    EducationPageContentViewSet, EducationProjectViewSet,
    EmergencyResponsePageContentViewSet, EmergencyResponseProjectViewSet,
    ResearchAndAnalysisPageContentViewSet, ResearchPublicationViewSet,
    ClimateChangePageContentViewSet, ClimateChangeGalleryImageViewSet, ClimateChangeCardViewSet,
    GoodGovernancePageContentViewSet, GoodGovernanceCardViewSet,
    ArmsControlPageContentViewSet, ArmsControlCardViewSet,
    YouthEngagementPageContentViewSet, YouthEngagementProjectViewSet,
    YouthEngagementSectionViewSet, YouthEngagementGalleryViewSet
)
from testimonials.api import TestimonialViewSet

router = DefaultRouter()
router.register(r'navigation', NavigationItemViewSet)
router.register(r'home-sliders', HomeSliderViewSet)
router.register(r'welcome-section', WelcomeSectionViewSet)
router.register(r'events', LatestEventViewSet)
router.register(r'thematic-areas', ThematicAreaViewSet)
router.register(r'campaigns', CampaignViewSet)
router.register(r'page-heroes', PageHeroViewSet)
router.register(r'missions', MissionViewSet)
router.register(r'publications', PublicationViewSet)
router.register(r'blog-posts', BlogPostViewSet)
router.register(r'peacebuilding-content', PeacebuildingPageContentViewSet)
router.register(r'peacebuilding-projects', PeacebuildingProjectViewSet)
router.register(r'education-content', EducationPageContentViewSet)
router.register(r'education-projects', EducationProjectViewSet)
router.register(r'emergency-response-content', EmergencyResponsePageContentViewSet)
router.register(r'emergency-response-projects', EmergencyResponseProjectViewSet)
router.register(r'research-analysis-content', ResearchAndAnalysisPageContentViewSet)
router.register(r'research-publications', ResearchPublicationViewSet)

# Climate Change
router.register(r'climate-change-content', ClimateChangePageContentViewSet)
router.register(r'climate-change-gallery', ClimateChangeGalleryImageViewSet)
router.register(r'climate-change-cards', ClimateChangeCardViewSet)
router.register(r'good-governance-content', GoodGovernancePageContentViewSet)
router.register(r'good-governance-cards', GoodGovernanceCardViewSet)
router.register(r'arms-control-content', ArmsControlPageContentViewSet)
router.register(r'arms-control-cards', ArmsControlCardViewSet)
router.register(r'youth-engagement-content', YouthEngagementPageContentViewSet)
router.register(r'youth-engagement-projects', YouthEngagementProjectViewSet)
router.register(r'youth-engagement-sections', YouthEngagementSectionViewSet)
router.register(r'youth-engagement-gallery', YouthEngagementGalleryViewSet)
router.register(r'testimonials', TestimonialViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
