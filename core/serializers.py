from rest_framework import serializers
from .models import (
    HomeSlider, WelcomeSection, LatestEvent, ThematicArea, Campaign, PageHero,
    Mission, Publication, BlogCategory, BlogPost, NavigationItem,
    SubNavigationItem, PeacebuildingPageContent, PeacebuildingProject,
    EducationPageContent, EducationProject, EmergencyResponsePageContent,
    EmergencyResponseProject, ResearchAndAnalysisPageContent, ResearchPublication,
    ClimateChangePageContent, ClimateChangeGalleryImage, ClimateChangeCard, 
    GoodGovernancePageContent, GoodGovernanceCard, ArmsControlPageContent, ArmsControlCard,
    YouthEngagementPageContent, YouthEngagementProject, YouthEngagementSection, YouthEngagementGallery
)

class SubNavigationItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubNavigationItem
        fields = ['title', 'url', 'order', 'is_active', 'is_external', 'open_in_new_tab', 'css_class']

class NavigationItemSerializer(serializers.ModelSerializer):
    sub_navigation = SubNavigationItemSerializer(source='sub_items', many=True, read_only=True)

    class Meta:
        model = NavigationItem
        fields = ['title', 'url', 'order', 'is_active', 'is_external', 'open_in_new_tab', 'css_class', 'sub_navigation']


class HomeSliderSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomeSlider
        fields = '__all__'

class WelcomeSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = WelcomeSection
        fields = '__all__'

class LatestEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = LatestEvent
        fields = '__all__'

class ThematicAreaSerializer(serializers.ModelSerializer):
    class Meta:
        model = ThematicArea
        fields = '__all__'

class CampaignSerializer(serializers.ModelSerializer):
    class Meta:
        model = Campaign
        fields = '__all__'

class PageHeroSerializer(serializers.ModelSerializer):
    class Meta:
        model = PageHero
        fields = '__all__'

class MissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Mission
        fields = '__all__'

class PublicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Publication
        fields = '__all__'

class BlogCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogCategory
        fields = '__all__'

class BlogPostSerializer(serializers.ModelSerializer):
    category = BlogCategorySerializer(read_only=True)
    published_date = serializers.DateTimeField(source='created_at', read_only=True)
    summary = serializers.CharField(source='content', read_only=True)
    
    class Meta:
        model = BlogPost
        fields = [
            'id', 'title', 'slug', 'category', 'featured_image', 'summary',
            'content', 'author', 'published_date', 'is_published'
        ]
        lookup_field = 'slug'

class PeacebuildingPageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = PeacebuildingPageContent
        fields = ['introduction_text', 'section_title']

class PeacebuildingProjectSerializer(serializers.ModelSerializer):
    link_url = serializers.CharField(source='get_link_url', read_only=True)
    
    class Meta:
        model = PeacebuildingProject
        fields = [
            'id', 'title', 'image', 'alt_text', 'link_type', 
            'link_url', 'order', 'aos_duration', 'aos_delay'
        ]

class EducationPageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = EducationPageContent
        fields = ['introduction_text', 'detailed_description', 'section_title', 'page_image']

class EducationProjectSerializer(serializers.ModelSerializer):
    link_url = serializers.CharField(source='get_link_url', read_only=True)
    
    class Meta:
        model = EducationProject
        fields = [
            'id', 'title', 'image', 'alt_text', 'link_type', 
            'link_url', 'order'
        ]

class EmergencyResponsePageContentSerializer(serializers.ModelSerializer):
    crisis_list = serializers.ListField(source='get_crisis_list', read_only=True)
    
    class Meta:
        model = EmergencyResponsePageContent
        fields = ['introduction_text', 'detailed_description', 'crisis_list', 'projects_section_title']

class EmergencyResponseProjectSerializer(serializers.ModelSerializer):
    link_url = serializers.SerializerMethodField()
    
    class Meta:
        model = EmergencyResponseProject
        fields = ['id', 'title', 'image', 'alt_text', 'link_type', 'link_url', 'order']
    
    def get_link_url(self, obj):
        return obj.get_link_url()

class ResearchAndAnalysisPageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = ResearchAndAnalysisPageContent
        fields = ['projects_section_title']

class ResearchPublicationSerializer(serializers.ModelSerializer):
    link_url = serializers.SerializerMethodField()
    
    class Meta:
        model = ResearchPublication
        fields = ['id', 'title', 'image', 'alt_text', 'link_type', 'link_url', 'order']
    
    def get_link_url(self, obj):
        return obj.get_link_url()


class ClimateChangePageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClimateChangePageContent
        fields = ['introduction_text', 'section_title', 'section_content']


class ClimateChangeGalleryImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClimateChangeGalleryImage
        fields = ['id', 'title', 'image', 'alt_text', 'caption', 'order']


class ClimateChangeCardSerializer(serializers.ModelSerializer):
    link_url = serializers.SerializerMethodField()

    class Meta:
        model = ClimateChangeCard
        fields = ['id', 'title', 'description', 'image', 'alt_text', 'link_type', 'link_url', 'order']

    def get_link_url(self, obj):
        return obj.get_link_url()


class GoodGovernancePageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = GoodGovernancePageContent
        fields = ['introduction_text', 'section_title', 'section_content']


class GoodGovernanceCardSerializer(serializers.ModelSerializer):
    link_url = serializers.SerializerMethodField()

    class Meta:
        model = GoodGovernanceCard
        fields = [
            'id', 'title', 'description', 'image', 'alt_text',
            'link_type', 'link_url', 'order'
        ]

    def get_link_url(self, obj):
        return obj.get_link_url()


class ArmsControlPageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = ArmsControlPageContent
        fields = ['introduction_text', 'section_title', 'section_content']


class ArmsControlCardSerializer(serializers.ModelSerializer):
    link_url = serializers.SerializerMethodField()

    class Meta:
        model = ArmsControlCard
        fields = [
            'id', 'title', 'description', 'image', 'alt_text',
            'link_type', 'link_url', 'order'
        ]

    def get_link_url(self, obj):
        return obj.get_link_url()


class YouthEngagementPageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = YouthEngagementPageContent
        fields = ['hero_title', 'hero_subtitle', 'introduction_text', 'detailed_description', 'section_title']


class YouthEngagementSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = YouthEngagementSection
        fields = ['id', 'title', 'description', 'image', 'image_alt', 'image_position', 'order']


class YouthEngagementGallerySerializer(serializers.ModelSerializer):
    class Meta:
        model = YouthEngagementGallery
        fields = ['id', 'title', 'image', 'alt_text', 'caption', 'order']


class YouthEngagementProjectSerializer(serializers.ModelSerializer):
    link_url = serializers.SerializerMethodField()

    class Meta:
        model = YouthEngagementProject
        fields = [
            'id', 'title', 'link_type', 'internal_url_name', 
            'external_url', 'link_url', 'order', 'is_active'
        ]

    def get_link_url(self, obj):
        return obj.get_link_url()
