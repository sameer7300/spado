from rest_framework import viewsets
from .models import (
    HomeSlider, WelcomeSection, LatestEvent, ThematicArea, Campaign, PageHero,
    Mission, Publication, BlogPost, NavigationItem, PeacebuildingPageContent,
    PeacebuildingProject, EducationPageContent, EducationProject,
    EmergencyResponsePageContent, EmergencyResponseProject, ResearchAndAnalysisPageContent, ResearchPublication,
    ClimateChangePageContent, ClimateChangeGalleryImage, ClimateChangeCard, GoodGovernancePageContent, GoodGovernanceCard,
    ArmsControlPageContent, ArmsControlCard, YouthEngagementPageContent, YouthEngagementProject,
    YouthEngagementSection, YouthEngagementGallery
)
from .serializers import (
    HomeSliderSerializer, WelcomeSectionSerializer, LatestEventSerializer,
    ThematicAreaSerializer, CampaignSerializer, PageHeroSerializer,
    MissionSerializer, PublicationSerializer, BlogPostSerializer,
    NavigationItemSerializer, PeacebuildingPageContentSerializer,
    PeacebuildingProjectSerializer, EducationPageContentSerializer,
    EducationProjectSerializer, EmergencyResponsePageContentSerializer,
    EmergencyResponseProjectSerializer, ResearchAndAnalysisPageContentSerializer, ResearchPublicationSerializer,
    ClimateChangePageContentSerializer, ClimateChangeGalleryImageSerializer, ClimateChangeCardSerializer,
    GoodGovernancePageContentSerializer, GoodGovernanceCardSerializer,
    ArmsControlPageContentSerializer, ArmsControlCardSerializer,
    YouthEngagementPageContentSerializer, YouthEngagementProjectSerializer,
    YouthEngagementSectionSerializer, YouthEngagementGallerySerializer
)

class NavigationItemViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = NavigationItem.objects.filter(is_active=True).order_by('order')
    serializer_class = NavigationItemSerializer

class HomeSliderViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = HomeSlider.objects.filter(is_active=True).order_by('order')
    serializer_class = HomeSliderSerializer

class WelcomeSectionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = WelcomeSection.objects.filter(is_active=True)
    serializer_class = WelcomeSectionSerializer

class LatestEventViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = LatestEvent.objects.filter(is_active=True).order_by('order', '-date_created')
    serializer_class = LatestEventSerializer

class ThematicAreaViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ThematicArea.objects.filter(is_active=True).order_by('order')
    serializer_class = ThematicAreaSerializer

class CampaignViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Campaign.objects.filter(is_active=True).order_by('order')
    serializer_class = CampaignSerializer

class PageHeroViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PageHero.objects.filter(is_active=True)
    serializer_class = PageHeroSerializer
    
    def get_queryset(self):
        queryset = super().get_queryset()
        page = self.request.query_params.get('page', None)
        if page is not None:
            queryset = queryset.filter(page=page)
        return queryset

class MissionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Mission.objects.filter(is_active=True)
    serializer_class = MissionSerializer

class PublicationViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Publication.objects.filter(is_active=True).order_by('order')
    serializer_class = PublicationSerializer

class BlogPostViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = BlogPost.objects.filter(is_published=True).order_by('-created_at')
    serializer_class = BlogPostSerializer
    lookup_field = 'slug'

class PeacebuildingPageContentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PeacebuildingPageContent.objects.filter(is_active=True)
    serializer_class = PeacebuildingPageContentSerializer

class PeacebuildingProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PeacebuildingProject.objects.filter(is_active=True).order_by('order')
    serializer_class = PeacebuildingProjectSerializer

class EducationPageContentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = EducationPageContent.objects.filter(is_active=True)
    serializer_class = EducationPageContentSerializer

class EducationProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = EducationProject.objects.filter(is_active=True).order_by('order')
    serializer_class = EducationProjectSerializer

class EmergencyResponsePageContentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = EmergencyResponsePageContent.objects.filter(is_active=True)
    serializer_class = EmergencyResponsePageContentSerializer

class EmergencyResponseProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = EmergencyResponseProject.objects.filter(is_active=True).order_by('order')
    serializer_class = EmergencyResponseProjectSerializer

class ResearchAndAnalysisPageContentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ResearchAndAnalysisPageContent.objects.filter(is_active=True)
    serializer_class = ResearchAndAnalysisPageContentSerializer

class ResearchPublicationViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ResearchPublication.objects.filter(is_active=True).order_by('order')
    serializer_class = ResearchPublicationSerializer


class ClimateChangePageContentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ClimateChangePageContent.objects.filter(is_active=True)
    serializer_class = ClimateChangePageContentSerializer


class ClimateChangeGalleryImageViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ClimateChangeGalleryImage.objects.filter(is_active=True).order_by('order')
    serializer_class = ClimateChangeGalleryImageSerializer


class ClimateChangeCardViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ClimateChangeCard.objects.filter(is_active=True).order_by('order')
    serializer_class = ClimateChangeCardSerializer


class GoodGovernancePageContentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = GoodGovernancePageContent.objects.filter(is_active=True)
    serializer_class = GoodGovernancePageContentSerializer


class GoodGovernanceCardViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = GoodGovernanceCard.objects.filter(is_active=True).order_by('order')
    serializer_class = GoodGovernanceCardSerializer


class ArmsControlPageContentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ArmsControlPageContent.objects.filter(is_active=True)
    serializer_class = ArmsControlPageContentSerializer


class ArmsControlCardViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ArmsControlCard.objects.filter(is_active=True).order_by('order')
    serializer_class = ArmsControlCardSerializer


class YouthEngagementPageContentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = YouthEngagementPageContent.objects.filter(is_active=True)
    serializer_class = YouthEngagementPageContentSerializer


class YouthEngagementProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = YouthEngagementProject.objects.filter(is_active=True).order_by('order')
    serializer_class = YouthEngagementProjectSerializer


class YouthEngagementSectionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = YouthEngagementSection.objects.filter(is_active=True).order_by('order')
    serializer_class = YouthEngagementSectionSerializer


class YouthEngagementGalleryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = YouthEngagementGallery.objects.filter(is_active=True).order_by('order')
    serializer_class = YouthEngagementGallerySerializer
