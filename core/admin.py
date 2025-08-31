from django.contrib import admin

admin.site.site_header = "Spado Administration"
admin.site.site_title = "Spado Admin Portal"
admin.site.index_title = "Spado management"
from .models import (
    ArmsControlPageContent,
    ArmsControlCard,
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
    YouthEngagementSection,
    YouthEngagementGallery,
    EducationPageContent,
    EducationProject,
    EmergencyResponsePageContent,
    EmergencyResponseProject,
    ResearchAndAnalysisPageContent,
    ResearchPublication,
    Publication,
    BlogCategory,
    BlogPost,
    NavigationItem,
    SubNavigationItem,
    ClimateChangePageContent,
    ClimateChangeGalleryImage,
    ClimateChangeCard,
    GoodGovernancePageContent,
    GoodGovernanceCard
)

@admin.register(HomeSlider)
class HomeSliderAdmin(admin.ModelAdmin):
    list_display = ('title', 'order', 'is_active', 'link_url')
    list_filter = ('is_active',)
    search_fields = ('title', 'subtitle')
    list_editable = ('order', 'is_active')

@admin.register(WelcomeTextSlider)
class WelcomeTextSliderAdmin(admin.ModelAdmin):
    list_display = ('text_preview', 'order', 'is_active')
    list_editable = ('order', 'is_active')

    def text_preview(self, obj):
        return obj.text[:50] + '...' if len(obj.text) > 50 else obj.text
    text_preview.short_description = 'Text'

@admin.register(WelcomeSection)
class WelcomeSectionAdmin(admin.ModelAdmin):
    list_display = ('main_title', 'is_active')
    list_editable = ('is_active',)

@admin.register(LatestEvent)
class LatestEventAdmin(admin.ModelAdmin):
    list_display = ('title', 'order', 'is_active', 'date_created')
    list_filter = ('is_active',)
    search_fields = ('title', 'description')
    list_editable = ('order', 'is_active')

@admin.register(ThematicArea)
class ThematicAreaAdmin(admin.ModelAdmin):
    list_display = ('title', 'order', 'column_size', 'is_active')
    list_filter = ('is_active', 'column_size')
    search_fields = ('title', 'description')
    list_editable = ('order', 'is_active', 'column_size')

@admin.register(Campaign)
class CampaignAdmin(admin.ModelAdmin):
    list_display = ('title', 'order', 'is_active')
    list_filter = ('is_active',)
    search_fields = ('title', 'description')
    list_editable = ('order', 'is_active')

@admin.register(CampaignSection)
class CampaignSectionAdmin(admin.ModelAdmin):
    list_display = ('main_title', 'is_active')
    list_editable = ('is_active',)

@admin.register(PageHero)
class PageHeroAdmin(admin.ModelAdmin):
    list_display = ('page', 'title', 'is_active')
    list_filter = ('is_active', 'page')
    search_fields = ('title', 'page')
    list_editable = ('title', 'is_active')
    ordering = ('page',)

@admin.register(Mission)
class MissionAdmin(admin.ModelAdmin):
    list_display = ('mission_heading_preview', 'is_active')
    list_editable = ('is_active',)
    fieldsets = (
        ('Goal Section', {
            'fields': ('goal_title', 'goal_content')
        }),
        ('Mission Section', {
            'fields': ('mission_title', 'mission_heading', 'mission_description_1', 'mission_description_2', 'mission_image')
        }),
        ('Status', {
            'fields': ('is_active',)
        }),
    )
    
    def mission_heading_preview(self, obj):
        return obj.mission_heading[:50] + '...' if len(obj.mission_heading) > 50 else obj.mission_heading
    mission_heading_preview.short_description = 'Mission Heading'

@admin.register(PeacebuildingPageContent)
class PeacebuildingPageContentAdmin(admin.ModelAdmin):
    list_display = ('introduction_preview', 'section_title', 'is_active')
    list_editable = ('is_active',)
    
    def introduction_preview(self, obj):
        return obj.introduction_text[:50] + '...' if len(obj.introduction_text) > 50 else obj.introduction_text
    introduction_preview.short_description = 'Introduction'

@admin.register(PeacebuildingProject)
class PeacebuildingProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'link_type', 'get_link_display', 'order', 'is_active')
    list_filter = ('is_active', 'link_type')
    search_fields = ('title', 'internal_url_name', 'external_url')
    list_editable = ('order', 'is_active')
    fieldsets = (
        ('Project Details', {
            'fields': ('title', 'image', 'alt_text')
        }),
        ('Link Settings', {
            'fields': ('link_type', 'internal_url_name', 'external_url'),
            'description': 'Choose link type and fill the corresponding field. Internal URLs use Django URL names, external URLs use full URLs.'
        }),
        ('Display Settings', {
            'fields': ('order', 'is_active')
        }),
        ('Animation Settings', {
            'fields': ('aos_duration', 'aos_delay'),
            'classes': ('collapse',)
        }),
    )
    
    def get_link_display(self, obj):
        if obj.link_type == 'internal':
            return obj.internal_url_name or 'No URL set'
        elif obj.link_type == 'external':
            return obj.external_url or 'No URL set'
        return 'No link'
    get_link_display.short_description = 'Link'

@admin.register(YouthEngagementPageContent)
class YouthEngagementPageContentAdmin(admin.ModelAdmin):
    list_display = ('hero_title', 'introduction_preview', 'is_active')
    list_editable = ('is_active',)
    fieldsets = (
        ('Hero Section', {
            'fields': ('hero_title', 'hero_subtitle')
        }),
        ('Content', {
            'fields': ('introduction_text', 'detailed_description', 'section_title')
        }),
        ('Status', {
            'fields': ('is_active',)
        }),
    )
    
    def introduction_preview(self, obj):
        return obj.introduction_text[:50] + '...' if len(obj.introduction_text) > 50 else obj.introduction_text
    introduction_preview.short_description = 'Introduction'


@admin.register(YouthEngagementSection)
class YouthEngagementSectionAdmin(admin.ModelAdmin):
    list_display = ('title', 'image_position', 'order', 'is_active')
    list_filter = ('is_active', 'image_position')
    search_fields = ('title', 'description')
    list_editable = ('order', 'is_active', 'image_position')
    fieldsets = (
        ('Section Content', {
            'fields': ('title', 'description')
        }),
        ('Image Settings', {
            'fields': ('image', 'image_alt', 'image_position')
        }),
        ('Display Settings', {
            'fields': ('order', 'is_active')
        }),
    )


@admin.register(YouthEngagementGallery)
class YouthEngagementGalleryAdmin(admin.ModelAdmin):
    list_display = ('title', 'order', 'is_active')
    list_filter = ('is_active',)
    search_fields = ('title', 'caption')
    list_editable = ('order', 'is_active')
    fieldsets = (
        ('Image Details', {
            'fields': ('title', 'image', 'alt_text', 'caption')
        }),
        ('Display Settings', {
            'fields': ('order', 'is_active')
        }),
    )


@admin.register(YouthEngagementProject)
class YouthEngagementProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'link_type', 'get_link_display', 'order', 'is_active')
    list_filter = ('is_active', 'link_type')
    search_fields = ('title', 'internal_url_name', 'external_url')
    list_editable = ('order', 'is_active')
    fieldsets = (
        ('Project Details', {
            'fields': ('title',)
        }),
        ('Link Settings', {
            'fields': ('link_type', 'internal_url_name', 'external_url'),
            'description': 'Choose link type and fill the corresponding field. Internal URLs use Django URL names, external URLs use full URLs.'
        }),
        ('Display Settings', {
            'fields': ('order', 'is_active')
        }),
    )
    
    def get_link_display(self, obj):
        if obj.link_type == 'internal':
            return obj.internal_url_name or 'No URL set'
        elif obj.link_type == 'external':
            return obj.external_url or 'No URL set'
        return 'No link'
    get_link_display.short_description = 'Link'

@admin.register(EducationPageContent)
class EducationPageContentAdmin(admin.ModelAdmin):
    list_display = ('introduction_preview', 'section_title', 'is_active')
    list_editable = ('is_active',)
    
    def introduction_preview(self, obj):
        return obj.introduction_text[:50] + '...' if len(obj.introduction_text) > 50 else obj.introduction_text
    introduction_preview.short_description = 'Introduction'

@admin.register(EducationProject)
class EducationProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'link_type', 'get_link_display', 'order', 'is_active')
    list_filter = ('is_active', 'link_type')
    search_fields = ('title', 'internal_url_name', 'external_url')
    list_editable = ('order', 'is_active')
    fieldsets = (
        ('Project Details', {
            'fields': ('title', 'image', 'alt_text')
        }),
        ('Link Settings', {
            'fields': ('link_type', 'internal_url_name', 'external_url'),
            'description': 'Choose link type and fill the corresponding field. Internal URLs use Django URL names, external URLs use full URLs.'
        }),
        ('Display Settings', {
            'fields': ('order', 'is_active')
        }),
    )
    
    def get_link_display(self, obj):
        if obj.link_type == 'internal':
            return obj.internal_url_name or 'No URL set'
        elif obj.link_type == 'external':
            return obj.external_url or 'No URL set'
        return 'No link'
    get_link_display.short_description = 'Link'

@admin.register(ArmsControlPageContent)
class ArmsControlPageContentAdmin(admin.ModelAdmin):
    list_display = ('section_title', 'introduction_preview', 'is_active', 'updated_at')
    list_editable = ('is_active',)
    search_fields = ('section_title', 'introduction_text')
    fieldsets = (
        ('Content', {
            'fields': ('introduction_text', 'section_title', 'section_content')
        }),
        ('Status', {
            'fields': ('is_active',)
        }),
    )
    
    def introduction_preview(self, obj):
        return obj.introduction_text[:70] + '...' if len(obj.introduction_text) > 70 else obj.introduction_text
    introduction_preview.short_description = 'Introduction Preview'


@admin.register(ArmsControlCard)
class ArmsControlCardAdmin(admin.ModelAdmin):
    list_display = ('title', 'link_type', 'get_link_display', 'order', 'is_active')
    list_filter = ('is_active', 'link_type', 'created_at')
    search_fields = ('title', 'description')
    list_editable = ('order', 'is_active')
    fieldsets = (
        ('Card Details', {
            'fields': ('title', 'description', 'image', 'alt_text')
        }),
        ('Link Settings', {
            'fields': ('link_type', 'internal_url_name', 'external_url'),
            'description': 'Choose link type and fill the corresponding field. Internal URLs use Django URL names, external URLs use full URLs.'
        }),
        ('Display Settings', {
            'fields': ('order', 'is_active')
        }),
    )
    
    def get_link_display(self, obj):
        if obj.link_type == 'internal':
            return obj.internal_url_name or 'No URL set'
        elif obj.link_type == 'external':
            return obj.external_url or 'No URL set'
        return 'No link'
    get_link_display.short_description = 'Link'


@admin.register(EmergencyResponsePageContent)
class EmergencyResponsePageContentAdmin(admin.ModelAdmin):
    list_display = ('introduction_preview', 'projects_section_title', 'is_active')
    list_editable = ('is_active',)
    
    def introduction_preview(self, obj):
        return obj.introduction_text[:50] + '...' if len(obj.introduction_text) > 50 else obj.introduction_text
    introduction_preview.short_description = 'Introduction'


@admin.register(EmergencyResponseProject)
class EmergencyResponseProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'link_type', 'get_link_display', 'order', 'is_active')
    list_filter = ('is_active', 'link_type')
    search_fields = ('title', 'internal_url_name', 'external_url')
    list_editable = ('order', 'is_active')
    fieldsets = (
        ('Project Details', {
            'fields': ('title', 'image', 'alt_text')
        }),
        ('Link Settings', {
            'fields': ('link_type', 'internal_url_name', 'external_url'),
            'description': 'Choose link type and fill the corresponding field. Internal URLs use Django URL names, external URLs use full URLs.'
        }),
        ('Display Settings', {
            'fields': ('order', 'is_active')
        }),
    )
    
    def get_link_display(self, obj):
        if obj.link_type == 'internal':
            return obj.internal_url_name or 'No URL set'
        elif obj.link_type == 'external':
            return obj.external_url or 'No URL set'
        return 'No link'
    get_link_display.short_description = 'Link'


@admin.register(ResearchAndAnalysisPageContent)
class ResearchAndAnalysisPageContentAdmin(admin.ModelAdmin):
    list_display = ('projects_section_title', 'is_active')
    list_editable = ('is_active',)


@admin.register(Publication)
class PublicationAdmin(admin.ModelAdmin):
    list_display = ('title', 'order', 'is_active')
    list_filter = ('is_active',)
    search_fields = ('title',)
    list_editable = ('order', 'is_active')
    fieldsets = (
        ('Publication Details',
            {'fields': ('title', 'image', 'alt_text')}),
        ('Display Settings',
            {'fields': ('order', 'is_active')}),
    )


@admin.register(BlogCategory)
class BlogCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'author', 'created_at', 'is_published')
    list_filter = ('is_published', 'category', 'created_at')
    search_fields = ('title', 'content')
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'created_at'
    fieldsets = (
        (None, {
            'fields': ('title', 'slug', 'content', 'featured_image')
        }),
        ('Metadata', {
            'fields': ('category', 'author', 'is_published')
        }),
    )


class SubNavigationItemInline(admin.TabularInline):
    model = SubNavigationItem
    extra = 0
    fields = ('title', 'url', 'order', 'is_active', 'is_external', 'open_in_new_tab')
    list_editable = ('order', 'is_active')


@admin.register(NavigationItem)
class NavigationItemAdmin(admin.ModelAdmin):
    list_display = ('title', 'url', 'order', 'is_active', 'is_external', 'has_sub_items')
    list_filter = ('is_active', 'is_external')
    search_fields = ('title', 'url')
    list_editable = ('order', 'is_active')
    inlines = [SubNavigationItemInline]
    fieldsets = (
        ('Navigation Details', {
            'fields': ('title', 'url', 'order')
        }),
        ('Settings', {
            'fields': ('is_active', 'is_external', 'open_in_new_tab', 'css_class')
        }),
    )

    def has_sub_items(self, obj):
        return obj.sub_items.filter(is_active=True).exists()
    has_sub_items.boolean = True
    has_sub_items.short_description = 'Has Dropdown'


@admin.register(SubNavigationItem)
class SubNavigationItemAdmin(admin.ModelAdmin):
    list_display = ('title', 'parent', 'url', 'order', 'is_active', 'is_external')
    list_filter = ('is_active', 'is_external', 'parent')
    search_fields = ('title', 'url', 'parent__title')
    list_editable = ('order', 'is_active')
    fieldsets = (
        ('Navigation Details', {
            'fields': ('parent', 'title', 'url', 'order')
        }),
        ('Settings', {
            'fields': ('is_active', 'is_external', 'open_in_new_tab', 'css_class')
        }),
    )


@admin.register(ResearchPublication)
class ResearchPublicationAdmin(admin.ModelAdmin):
    list_display = ('title', 'link_type', 'get_link_display', 'order', 'is_active')
    list_filter = ('is_active', 'link_type')
    search_fields = ('title',)
    list_editable = ('order', 'is_active')
    fieldsets = (
        ('Publication Details', {
            'fields': ('title', 'image', 'alt_text')
        }),
        ('Link Settings', {
            'fields': ('link_type', 'internal_link', 'external_link')
        }),
        ('Display Settings', {
            'fields': ('order', 'is_active')
        }),
    )

    def get_link_display(self, obj):
        if obj.link_type == 'internal' and obj.internal_link:
            return f"Internal: {obj.internal_link}"
        elif obj.link_type == 'external' and obj.external_link:
            return f"External: {obj.external_link[:30]}..."
        return "No link"
    get_link_display.short_description = 'Link'


@admin.register(ClimateChangePageContent)
class ClimateChangePageContentAdmin(admin.ModelAdmin):
    list_display = ('section_title', 'introduction_preview', 'is_active', 'updated_at')
    list_editable = ('is_active',)
    search_fields = ('section_title', 'introduction_text')
    fieldsets = (
        ('Content', {
            'fields': ('introduction_text', 'section_title', 'section_content')
        }),
        ('Status', {
            'fields': ('is_active',)
        }),
    )
    
    def introduction_preview(self, obj):
        return obj.introduction_text[:70] + '...' if len(obj.introduction_text) > 70 else obj.introduction_text
    introduction_preview.short_description = 'Introduction Preview'


@admin.register(ClimateChangeGalleryImage)
class ClimateChangeGalleryImageAdmin(admin.ModelAdmin):
    list_display = ('title', 'order', 'is_active', 'created_at')
    list_filter = ('is_active', 'created_at')
    search_fields = ('title', 'caption')
    list_editable = ('order', 'is_active')
    fieldsets = (
        ('Image Details', {
            'fields': ('title', 'image', 'alt_text', 'caption')
        }),
        ('Display Settings', {
            'fields': ('order', 'is_active')
        }),
    )


@admin.register(ClimateChangeCard)
class ClimateChangeCardAdmin(admin.ModelAdmin):
    list_display = ('title', 'link_type', 'get_link_display', 'order', 'is_active')
    list_filter = ('is_active', 'link_type', 'created_at')
    search_fields = ('title', 'description')
    list_editable = ('order', 'is_active')

    def get_link_display(self, obj):
        if obj.link_type == 'internal':
            return obj.internal_link or 'No URL set'
        elif obj.link_type == 'external':
            return obj.external_link or 'No URL set'
        return 'No link'
    get_link_display.short_description = 'Link'


@admin.register(GoodGovernancePageContent)
class GoodGovernancePageContentAdmin(admin.ModelAdmin):
    list_display = ('section_title', 'introduction_preview', 'is_active', 'updated_at')
    list_editable = ('is_active',)
    search_fields = ('section_title', 'introduction_text')
    fieldsets = (
        ('Content', {
            'fields': ('introduction_text', 'section_title', 'section_content')
        }),
        ('Status', {
            'fields': ('is_active',)
        }),
    )
    
    def introduction_preview(self, obj):
        return obj.introduction_text[:70] + '...' if len(obj.introduction_text) > 70 else obj.introduction_text
    introduction_preview.short_description = 'Introduction Preview'


@admin.register(GoodGovernanceCard)
class GoodGovernanceCardAdmin(admin.ModelAdmin):
    list_display = ('title', 'link_type', 'get_link_display', 'order', 'is_active')
    list_filter = ('is_active', 'link_type', 'created_at')
    search_fields = ('title', 'description')
    list_editable = ('order', 'is_active')
    fieldsets = (
        ('Card Details', {
            'fields': ('title', 'description', 'image', 'alt_text')
        }),
        ('Link Settings', {
            'fields': ('link_type', 'internal_url_name', 'external_url'),
            'description': 'Choose link type and fill the corresponding field. Internal URLs use Django URL names, external URLs use full URLs.'
        }),
        ('Display Settings', {
            'fields': ('order', 'is_active')
        }),
    )
    
    def get_link_display(self, obj):
        if obj.link_type == 'internal':
            return obj.internal_url_name or 'No URL set'
        elif obj.link_type == 'external':
            return obj.external_url or 'No URL set'
        return 'No link'
    get_link_display.short_description = 'Link'
