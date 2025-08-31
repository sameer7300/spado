from django.db import models
from django.contrib.auth.models import User
from django.utils.text import slugify
from django.urls import reverse, NoReverseMatch
from django.utils import timezone
from ckeditor.fields import RichTextField

# Home Page Models

class HomeSlider(models.Model):
    """Admin-manageable hero slider images for home page"""
    title = models.CharField(max_length=200, help_text="Slider title text")
    subtitle = models.CharField(max_length=300, blank=True, help_text="Optional subtitle text")
    background_image = models.ImageField(upload_to='home/slider/', help_text="Background image for slider")
    link_url = models.URLField(blank=True, help_text="Optional link URL")
    link_text = models.CharField(max_length=100, blank=True, help_text="Link button text")
    order = models.PositiveIntegerField(default=1, help_text="Display order (1 = first)")
    is_active = models.BooleanField(default=True, help_text="Show this slide")
    
    class Meta:
        ordering = ['order']
        verbose_name = "Home Page Slider"
        verbose_name_plural = "Home Page Sliders"
    
    def __str__(self):
        return f"{self.title} (Order: {self.order})"

class WelcomeTextSlider(models.Model):
    """Text slides for welcome section"""
    text = models.TextField(help_text="Welcome text content")
    order = models.PositiveIntegerField(default=1, help_text="Display order (1 = first)")
    is_active = models.BooleanField(default=True, help_text="Show this text slide")
    
    class Meta:
        ordering = ['order']
        verbose_name = "Welcome Text Slide"
        verbose_name_plural = "Welcome Text Slides"
    
    def __str__(self):
        return f"{self.text[:50]}... (Order: {self.order})"

class WelcomeSection(models.Model):
    """Welcome section content"""
    section_title = models.CharField(max_length=100, default="Welcome to", help_text="Section title")
    main_title = models.CharField(max_length=200, default="Sustainable Peace And Development Organization (SPADO)", help_text="Main organization title")
    description_1 = models.TextField(help_text="First description paragraph")
    description_2 = models.TextField(help_text="Second description paragraph")
    left_image = models.ImageField(upload_to='home/welcome/', help_text="Left side image")
    right_image = models.ImageField(upload_to='home/welcome/', help_text="Right side image")
    is_active = models.BooleanField(default=True, help_text="Show this welcome section")
    
    class Meta:
        verbose_name = "Welcome Section"
        verbose_name_plural = "Welcome Sections"
    
    def __str__(self):
        return f"Welcome Section - {self.main_title[:30]}..."

class LatestEvent(models.Model):
    """Latest events and updates cards"""
    title = models.CharField(max_length=200, help_text="Event title")
    description = models.TextField(help_text="Event description")
    image = models.ImageField(upload_to='home/events/', help_text="Event image")
    link_url = models.URLField(blank=True, help_text="Link to full event details")
    date_created = models.DateTimeField(auto_now_add=True)
    order = models.PositiveIntegerField(default=1, help_text="Display order (1 = first)")
    is_active = models.BooleanField(default=True, help_text="Show this event")
    aos_animation = models.CharField(max_length=50, default="fadeInUp", help_text="AOS animation type")
    aos_duration = models.CharField(max_length=10, default="0.5s", help_text="AOS animation duration")
    aos_delay = models.CharField(max_length=10, default=".3s", help_text="AOS animation delay")
    
    class Meta:
        ordering = ['order', '-date_created']
        verbose_name = "Latest Event"
        verbose_name_plural = "Latest Events"
    
    def __str__(self):
        return self.title

class ThematicArea(models.Model):
    """Thematic areas cards with AOS animations"""
    title = models.CharField(max_length=200, help_text="Thematic area title")
    description = models.TextField(help_text="Brief description")
    background_image = models.ImageField(upload_to='home/thematic/', help_text="Background image")
    link_url = models.CharField(max_length=200, help_text="Django URL name (e.g., 'peacebuilding')")
    order = models.PositiveIntegerField(default=1, help_text="Display order (1 = first)")
    is_active = models.BooleanField(default=True, help_text="Show this thematic area")
    
    # Grid layout options
    COLUMN_CHOICES = [
        ('col-lg-3', 'Small (3 columns)'),
        ('col-lg-4', 'Medium (4 columns)'),
        ('col-lg-6', 'Large (6 columns)'),
    ]
    column_size = models.CharField(max_length=20, choices=COLUMN_CHOICES, default='col-lg-3', help_text="Card size")
    
    # AOS Animation settings
    aos_animation = models.CharField(max_length=50, default="fadeInUp", help_text="AOS animation type")
    aos_duration = models.CharField(max_length=10, default="0.5s", help_text="AOS animation duration")
    aos_delay = models.CharField(max_length=10, default=".3s", help_text="AOS animation delay")
    
    class Meta:
        ordering = ['order']
        verbose_name = "Thematic Area"
        verbose_name_plural = "Thematic Areas"
    
    def __str__(self):
        return self.title

class Campaign(models.Model):
    """Campaign section items"""
    title = models.CharField(max_length=200, help_text="Campaign title")
    description = models.TextField(help_text="Campaign description")
    image = models.ImageField(upload_to='home/campaigns/', help_text="Campaign image")
    link_url = models.CharField(max_length=200, help_text="Django URL name (e.g., 'stop_killer_robots')")
    order = models.PositiveIntegerField(default=1, help_text="Display order (1 = first)")
    is_active = models.BooleanField(default=True, help_text="Show this campaign")
    
    class Meta:
        ordering = ['order']
        verbose_name = "Campaign"
        verbose_name_plural = "Campaigns"
    
    def __str__(self):
        return self.title

class CampaignSection(models.Model):
    """Campaign section header content"""
    main_title = models.CharField(max_length=200, default="Campaigns", help_text="Main section title")
    subtitle = models.CharField(max_length=300, default="Pakistan Regional Meeting on Lethal Autonomous Weapons Systems (LAWs)", help_text="Section subtitle")
    is_active = models.BooleanField(default=True, help_text="Show this campaign section")
    
    class Meta:
        verbose_name = "Campaign Section Header"
        verbose_name_plural = "Campaign Section Headers"
    
    def __str__(self):
        return self.main_title


class PageHero(models.Model):
    PAGE_CHOICES = [
        ('about', 'About Us'),
        ('peacebuilding', 'Peacebuilding'),
        ('youth_engagement', 'Youth Engagement'),
        ('education', 'Education'),
        ('emergency_response', 'Emergency Response'),
        ('research_analysis', 'Research & Analysis'),
        ('stop_killer_robots', 'Stop Killer Robots'),
        ('small_arms_research', 'Small Arms Research'),
        ('international_action', 'International Action'),
        ('icbl', 'ICBL'),
        ('armed_violence_disability', 'Armed Violence & Disability'),
        ('armed_violence_development', 'Armed Violence & Development'),
        ('climate_change', 'Climate Change'),
        ('pakistan_youth_climate_initiative', 'Pakistan Youth Climate Initiative'),
        ('youth_ambassadors_climate_protection', 'Youth Ambassadors Climate Protection'),
        ('active_citizens_combat_climate_change', 'Active Citizens Combat Climate Change'),
        ('take_child_to_school', 'Take Child to School'),
        ('poetry_for_peace', 'Poetry for Peace'),
        ('primary_education', 'Primary Education'),
        ('promoting_community', 'Promoting Community'),
        ('promoting_peace_madaris', 'Promoting Peace in Madaris'),
        ('protection_of_children', 'Protection of Children'),
        ('relief_and_development', 'Relief and Development'),
        ('relief_rehabilitation', 'Relief Rehabilitation'),
        ('school_project', 'School Project'),
        ('youth_centers', 'Youth Centers'),
        ('youth_engagement_bahawalpur', 'Youth Engagement Bahawalpur'),
        ('youth_for_peace', 'Youth for Peace'),
        ('livelihood_support', 'Livelihood Support'),
        ('visit_to_kabul', 'Visit to Kabul'),
        ('study_of_conflict', 'Study of Conflict'),
        ('crimes_small_arms_peshawar', 'Crimes and Small Arms in Peshawar'),
        ('landmines_and_explosive', 'Landmines and Explosive'),
        ('light_weapons', 'Light Weapons'),
        ('armed_violence_and_disability', 'Armed Violence and Disability'),
        ('armed_violence_and_development', 'Armed Violence and Development'),
        ('news', 'News'),
        ('blog', 'Blog'),
        ('testimonials', 'Testimonials'),
        ('contact', 'Contact Us'),
    ]

    page = models.CharField(max_length=100, choices=PAGE_CHOICES, unique=True, help_text="Select the page for this hero section.")
    title = models.CharField(max_length=200, help_text="Hero section title")
    background_image = models.ImageField(upload_to='hero_images/', help_text="Background image for the hero section")
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"Hero for {self.get_page_display()} Page"

    class Meta:
        verbose_name = "Page Hero"
        verbose_name_plural = "Page Heroes"


class Mission(models.Model):
    """Mission section content for About page"""
    goal_title = models.CharField(max_length=100, default="Goal", help_text="Goal section title")
    goal_content = models.TextField(help_text="Goal description content")
    
    mission_title = models.CharField(max_length=100, default="Our Mission", help_text="Mission section title")
    mission_heading = models.CharField(max_length=300, help_text="Mission main heading")
    mission_description_1 = models.TextField(help_text="First mission description paragraph")
    mission_description_2 = models.TextField(help_text="Second mission description paragraph")
    
    mission_image = models.ImageField(upload_to='about/mission/', help_text="Mission section image")
    
    is_active = models.BooleanField(default=True, help_text="Show this mission content")
    
    class Meta:
        verbose_name = "Mission Content"
        verbose_name_plural = "Mission Contents"
    
    def __str__(self):
        return f"Mission Content - {self.mission_heading[:50]}..."


class PeacebuildingPageContent(models.Model):
    """Main content for peacebuilding page"""
    introduction_text = models.TextField(help_text="Introduction paragraph for peacebuilding page")
    section_title = models.CharField(max_length=100, default="Peacebuilding Projects", help_text="Projects section title")
    is_active = models.BooleanField(default=True, help_text="Show this content")
    
    class Meta:
        verbose_name = "Peacebuilding Page Content"
        verbose_name_plural = "Peacebuilding Page Contents"
    
    def __str__(self):
        return f"Peacebuilding Content - {self.introduction_text[:50]}..."


class PeacebuildingProject(models.Model):
    """Individual peacebuilding project cards"""
    LINK_TYPE_CHOICES = [
        ('internal', 'Internal Django URL (e.g., peaceful_karachi)'),
        ('external', 'External URL (e.g., https://example.com)'),
        ('none', 'No Link'),
    ]
    
    title = models.CharField(max_length=200, help_text="Project title")
    image = models.ImageField(upload_to='peacebuilding-projects/', help_text="Project image")
    link_type = models.CharField(max_length=10, choices=LINK_TYPE_CHOICES, default='internal', help_text="Type of link")
    internal_url_name = models.CharField(max_length=100, blank=True, help_text="Django URL name (e.g., 'peaceful_karachi') - used when link type is 'internal'")
    external_url = models.URLField(blank=True, help_text="Full external URL (e.g., 'https://example.com') - used when link type is 'external'")
    alt_text = models.CharField(max_length=200, help_text="Image alt text for accessibility")
    order = models.PositiveIntegerField(default=1, help_text="Display order (1 = first)")
    is_active = models.BooleanField(default=True, help_text="Show this project")
    
    # Animation settings
    aos_duration = models.CharField(max_length=10, default="0.5s", help_text="AOS animation duration")
    aos_delay = models.CharField(max_length=10, default=".3s", help_text="AOS animation delay")
    
    class Meta:
        ordering = ['order']
        verbose_name = "Peacebuilding Project"
        verbose_name_plural = "Peacebuilding Projects"
    
    def __str__(self):
        return self.title
    
    def get_link_url(self):
        """Return the appropriate URL based on link type"""
        if self.link_type == 'external' and self.external_url:
            return self.external_url
        elif self.link_type == 'internal' and self.internal_url_name:
            try:
                return reverse(self.internal_url_name)
            except NoReverseMatch:
                return '#'
        return '#'


class YouthEngagementPageContent(models.Model):
    """Main content for youth engagement page"""
    hero_title = models.CharField(max_length=200, default="Youth Engagement", help_text="Hero section title")
    hero_subtitle = models.TextField(blank=True, help_text="Hero section subtitle")
    introduction_text = models.TextField(help_text="Main introduction paragraph")
    detailed_description = models.TextField(help_text="Detailed description in the white box")
    section_title = models.CharField(max_length=200, default="Below are some of the major youth related interventions of SPADO:", help_text="Section title before the project links")
    is_active = models.BooleanField(default=True, help_text="Show this content")
    
    class Meta:
        verbose_name = "Youth Engagement Page Content"
        verbose_name_plural = "Youth Engagement Page Contents"
    
    def __str__(self):
        return f"Youth Engagement Content - {self.hero_title}"


class YouthEngagementSection(models.Model):
    """Individual sections with content and images for youth engagement page"""
    title = models.CharField(max_length=200, help_text="Section title")
    description = models.TextField(help_text="Section description/content")
    image = models.ImageField(upload_to='youth-engagement/sections/', help_text="Section image")
    image_alt = models.CharField(max_length=200, blank=True, help_text="Image alt text for accessibility")
    image_position = models.CharField(
        max_length=10,
        choices=[('left', 'Left'), ('right', 'Right')],
        default='right',
        help_text="Position of image relative to text"
    )
    order = models.PositiveIntegerField(default=1, help_text="Display order (1 = first)")
    is_active = models.BooleanField(default=True, help_text="Show this section")
    
    class Meta:
        ordering = ['order']
        verbose_name = "Youth Engagement Section"
        verbose_name_plural = "Youth Engagement Sections"
    
    def __str__(self):
        return self.title


class YouthEngagementProject(models.Model):
    """Individual youth engagement project links/buttons"""
    LINK_TYPE_CHOICES = [
        ('internal', 'Internal Django URL (e.g., pak_afg_youth_engagement)'),
        ('external', 'External URL (e.g., https://example.com)'),
        ('none', 'No Link'),
    ]
    
    title = models.CharField(max_length=200, help_text="Project/button title")
    link_type = models.CharField(max_length=10, choices=LINK_TYPE_CHOICES, default='internal', help_text="Type of link")
    internal_url_name = models.CharField(max_length=100, blank=True, help_text="Django URL name (e.g., 'pak_afg_youth_engagement') - used when link type is 'internal'")
    external_url = models.URLField(blank=True, help_text="Full external URL (e.g., 'https://example.com') - used when link type is 'external'")
    order = models.PositiveIntegerField(default=1, help_text="Display order (1 = first)")
    is_active = models.BooleanField(default=True, help_text="Show this project")
    
    class Meta:
        ordering = ['order']
        verbose_name = "Youth Engagement Project"
        verbose_name_plural = "Youth Engagement Projects"
    
    def __str__(self):
        return self.title
    
    def get_link_url(self):
        """Return the appropriate URL based on link type"""
        if self.link_type == 'external' and self.external_url:
            return self.external_url
        elif self.link_type == 'internal' and self.internal_url_name:
            try:
                return reverse(self.internal_url_name)
            except NoReverseMatch:
                return '#'
        return '#'


class YouthEngagementGallery(models.Model):
    """Gallery images for youth engagement page"""
    title = models.CharField(max_length=200, help_text="Gallery image title")
    image = models.ImageField(upload_to='youth-engagement/gallery/', help_text="Gallery image")
    alt_text = models.CharField(max_length=200, blank=True, help_text="Image alt text for accessibility")
    caption = models.TextField(blank=True, help_text="Image caption")
    order = models.PositiveIntegerField(default=1, help_text="Display order (1 = first)")
    is_active = models.BooleanField(default=True, help_text="Show this image")
    
    class Meta:
        ordering = ['order']
        verbose_name = "Youth Engagement Gallery Image"
        verbose_name_plural = "Youth Engagement Gallery Images"
    
    def __str__(self):
        return self.title


class EducationPageContent(models.Model):
    """Content for the main Education page."""
    introduction_text = models.TextField(help_text="Main introduction paragraph.")
    detailed_description = models.TextField(help_text="Detailed description in the white box.")
    section_title = models.CharField(max_length=200, default="Education Projects", help_text="The title for the projects section.")
    page_image = models.ImageField(upload_to='education/', help_text="Side image on the page.")
    is_active = models.BooleanField(default=True, help_text="Display this content on the page.")

    class Meta:
        verbose_name = "Education Page Content"
        verbose_name_plural = "Education Page Content"

    def __str__(self):
        return f"Education Page Content - Active: {self.is_active}"


class ArmsControlPageContent(models.Model):
    introduction_text = RichTextField(
        help_text="Full-width introduction text that appears at the top of the page"
    )
    section_title = models.CharField(
        max_length=200,
        help_text="Title for the main content section",
        default=''
    )
    section_content = RichTextField(
        help_text="Main content with bullet points and paragraphs", default=''
    )
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Arms Control Page Content"
        verbose_name_plural = "Arms Control Page Content"

    def __str__(self):
        return f"Arms Control Content - {self.id}"


class ArmsControlCard(models.Model):
    LINK_TYPE_CHOICES = [
        ('internal', 'Internal Link'),
        ('external', 'External Link'),
        ('none', 'No Link'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='arms_control/cards/')
    alt_text = models.CharField(max_length=200, blank=True)
    link_type = models.CharField(
        max_length=10,
        choices=LINK_TYPE_CHOICES,
        default='none'
    )
    internal_url_name = models.CharField(
        max_length=100,
        blank=True,
        help_text="Django URL name for internal links"
    )
    external_url = models.URLField(
        blank=True,
        help_text="Full URL for external links"
    )
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Arms Control Card"
        verbose_name_plural = "Arms Control Cards"
        ordering = ['order', 'created_at']

    def __str__(self):
        return self.title

    def get_link_url(self):
        if self.link_type == 'internal' and self.internal_url_name:
            try:
                from django.urls import reverse
                return reverse(self.internal_url_name)
            except:
                return '#'
        elif self.link_type == 'external' and self.external_url:
            return self.external_url
        return '#'

class EducationProject(models.Model):
    """Represents a single project card on the Education page."""
    LINK_TYPE_CHOICES = [
        ('internal', 'Internal Django URL'),
        ('external', 'External URL'),
        ('none', 'No Link'),
    ]

    title = models.CharField(max_length=200, help_text="The title of the project.")
    image = models.ImageField(upload_to='education/projects/', help_text="Project image.")
    alt_text = models.CharField(max_length=255, default="Education project image", help_text="Alt text for the project image.")
    link_type = models.CharField(max_length=10, choices=LINK_TYPE_CHOICES, default='internal', help_text="The type of link for the project.")
    internal_url_name = models.CharField(max_length=100, blank=True, help_text="Django URL name (e.g., 'school_project') for internal links.")
    external_url = models.URLField(blank=True, help_text="The full external URL for the project link.")
    order = models.PositiveIntegerField(default=1, help_text="Display order for the projects (1 is first).")
    is_active = models.BooleanField(default=True, help_text="Whether the project is displayed on the page.")

    class Meta:
        ordering = ['order']
        verbose_name = "Education Project"
        verbose_name_plural = "Education Projects"

    def __str__(self):
        return self.title

    def get_link_url(self):
        """Returns the correct URL based on the link type."""
        if self.link_type == 'external' and self.external_url:
            return self.external_url
        elif self.link_type == 'internal' and self.internal_url_name:
            try:
                return reverse(self.internal_url_name)
            except NoReverseMatch:
                return '#'
        return '#'


class EmergencyResponsePageContent(models.Model):
    """Content for the Emergency Response page."""
    introduction_text = models.TextField(help_text="Main introduction paragraph.")
    detailed_description = models.TextField(help_text="Detailed description in the white box.")
    crisis_list = models.TextField(help_text="Comma-separated list of crises (e.g., 2005 Earthquake, 2010 Floods).")
    projects_section_title = models.CharField(max_length=200, default="Emergency Response Projects", help_text="The title for the projects section.")
    is_active = models.BooleanField(default=True, help_text="Display this content on the page.")

    class Meta:
        verbose_name = "Emergency Response Page Content"
        verbose_name_plural = "Emergency Response Page Content"

    def __str__(self):
        return f"Emergency Response Page Content - Active: {self.is_active}"

    def get_crisis_list(self):
        """Returns the crisis list as a Python list."""
        return [item.strip() for item in self.crisis_list.split(',') if item.strip()]


class ResearchAndAnalysisPageContent(models.Model):
    projects_section_title = models.CharField(max_length=200, default='Research Publications')
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.projects_section_title

    class Meta:
        verbose_name = 'Research and Analysis Page Content'
        verbose_name_plural = 'Research and Analysis Page Content'


class Publication(models.Model):
    title = models.CharField(max_length=255)
    image = models.ImageField(upload_to='publications/')
    alt_text = models.CharField(max_length=255, help_text="Provide a descriptive alt text for the image.")
    order = models.PositiveIntegerField(default=0, help_text="Order in which the publication will be displayed.")
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title


class BlogCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True, blank=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = 'Blog Category'
        verbose_name_plural = 'Blog Categories'


class BlogPost(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200, unique=True, blank=True)
    content = models.TextField()
    author = models.ForeignKey(User, on_delete=models.CASCADE, default=1)
    category = models.ForeignKey(BlogCategory, on_delete=models.CASCADE, default=1)
    featured_image = models.ImageField(upload_to='blog/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_published = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Blog Post'
        verbose_name_plural = 'Blog Posts'

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def get_absolute_url(self):
        return reverse('blog_detail', kwargs={'slug': self.slug})


class NavigationItem(models.Model):
    title = models.CharField(max_length=100)
    url = models.CharField(max_length=200, help_text="URL path (e.g., '/about/', '/contact/', 'https://external.com')")
    order = models.PositiveIntegerField(default=0, help_text="Order of appearance in navigation")
    is_active = models.BooleanField(default=True)
    is_external = models.BooleanField(default=False, help_text="Check if this is an external link")
    open_in_new_tab = models.BooleanField(default=False, help_text="Open link in new tab")
    css_class = models.CharField(max_length=100, blank=True, help_text="Additional CSS classes")
    
    class Meta:
        ordering = ['order', 'title']
        verbose_name = 'Navigation Item'
        verbose_name_plural = 'Navigation Items'
    
    def __str__(self):
        return self.title


class SubNavigationItem(models.Model):
    parent = models.ForeignKey(NavigationItem, on_delete=models.CASCADE, related_name='sub_items')
    title = models.CharField(max_length=100)
    url = models.CharField(max_length=200, help_text="URL path (e.g., '/about/', '/contact/', 'https://external.com')")
    order = models.PositiveIntegerField(default=0, help_text="Order of appearance in dropdown")
    is_active = models.BooleanField(default=True)
    is_external = models.BooleanField(default=False, help_text="Check if this is an external link")
    open_in_new_tab = models.BooleanField(default=False, help_text="Open link in new tab")
    css_class = models.CharField(max_length=100, blank=True, help_text="Additional CSS classes")
    
    class Meta:
        ordering = ['order', 'title']
        verbose_name = 'Sub Navigation Item'
        verbose_name_plural = 'Sub Navigation Items'
    
    def __str__(self):
        return f"{self.parent.title} > {self.title}"


class ClimateChangePageContent(models.Model):
    introduction_text = RichTextField(
        help_text="Full-width introduction text that appears at the top of the page"
    )
    section_title = models.CharField(
        max_length=200,
        help_text="Title for the main content section"
    )
    section_content = RichTextField(
        help_text="Main content with bullet points and paragraphs"
    )
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Climate Change Page Content"
        verbose_name_plural = "Climate Change Page Content"

    def __str__(self):
        return f"Climate Change Content - {self.section_title}"


class ClimateChangeGalleryImage(models.Model):
    title = models.CharField(max_length=200)
    image = models.ImageField(upload_to='climate_change/gallery/')
    alt_text = models.CharField(max_length=200, blank=True)
    caption = models.TextField(blank=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Climate Change Gallery Image"
        verbose_name_plural = "Climate Change Gallery Images"
        ordering = ['order', 'created_at']

    def __str__(self):
        return self.title


class ClimateChangeCard(models.Model):
    LINK_TYPE_CHOICES = [
        ('internal', 'Internal Link'),
        ('external', 'External Link'),
        ('none', 'No Link'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='climate_change/cards/')
    alt_text = models.CharField(max_length=200, blank=True)
    link_type = models.CharField(
        max_length=10,
        choices=LINK_TYPE_CHOICES,
        default='none'
    )
    internal_url_name = models.CharField(
        max_length=100,
        blank=True,
        help_text="Django URL name for internal links"
    )
    external_url = models.URLField(
        blank=True,
        help_text="Full URL for external links"
    )
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Climate Change Card"
        verbose_name_plural = "Climate Change Cards"
        ordering = ['order', 'created_at']

    def __str__(self):
        return self.title

    def get_link_url(self):
        if self.link_type == 'internal' and self.internal_url_name:
            try:
                from django.urls import reverse
                return reverse(self.internal_url_name)
            except:
                return '#'
        elif self.link_type == 'external' and self.external_url:
            return self.external_url
        return '#'


class ResearchPublication(models.Model):
    LINK_CHOICES = [
        ('internal', 'Internal Link'),
        ('external', 'External Link'),
        ('none', 'None'),
    ]

    title = models.CharField(max_length=255)
    image = models.ImageField(upload_to='research_analysis/projects/')
    alt_text = models.CharField(max_length=255, help_text="Provide a brief, descriptive alt text for the image.")
    link_type = models.CharField(max_length=10, choices=LINK_CHOICES, default='none')
    internal_link = models.CharField(
        max_length=200, 
        blank=True, 
        null=True, 
        help_text="Enter the URL name for an internal link (e.g., 'project_detail'). Use only if 'Link Type' is 'Internal Link'."
    )
    external_link = models.URLField(max_length=200, blank=True, null=True, help_text="Enter the full URL for an external link. Use only if 'Link Type' is 'External Link'.")
    order = models.PositiveIntegerField(default=0, help_text="Order in which the project appears.")
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = 'Research Publication'
        verbose_name_plural = 'Research Publications'

    def __str__(self):
        return self.title

    def get_link_url(self):
        if self.link_type == 'internal' and self.internal_link:
            try:
                return reverse(self.internal_link)
            except NoReverseMatch:
                return '#'
        elif self.link_type == 'external' and self.external_link:
            return self.external_link
        return '#'


class GoodGovernancePageContent(models.Model):
    introduction_text = RichTextField(
        help_text="Full-width introduction text that appears at the top of the page"
    )
    section_title = models.CharField(
        max_length=200,
        help_text="Title for the main content section"
    )
    section_content = RichTextField(
        help_text="Main content with bullet points and paragraphs"
    )
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Good Governance Page Content"
        verbose_name_plural = "Good Governance Page Content"

    def __str__(self):
        return f"Good Governance Content - {self.section_title}"


class GoodGovernanceCard(models.Model):
    LINK_TYPE_CHOICES = [
        ('internal', 'Internal Link'),
        ('external', 'External Link'),
        ('none', 'No Link'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='good_governance/cards/')
    alt_text = models.CharField(max_length=200, blank=True)
    link_type = models.CharField(
        max_length=10,
        choices=LINK_TYPE_CHOICES,
        default='none'
    )
    internal_url_name = models.CharField(
        max_length=100,
        blank=True,
        help_text="Django URL name for internal links"
    )
    external_url = models.URLField(
        blank=True,
        help_text="Full URL for external links"
    )
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Good Governance Card"
        verbose_name_plural = "Good Governance Cards"
        ordering = ['order', 'created_at']

    def __str__(self):
        return self.title

    def get_link_url(self):
        if self.link_type == 'internal' and self.internal_url_name:
            try:
                from django.urls import reverse
                return reverse(self.internal_url_name)
            except:
                return '#'
        elif self.link_type == 'external' and self.external_url:
            return self.external_url
        return '#'


class EmergencyResponseProject(models.Model):
    """Represents a single project card on the Emergency Response page."""
    LINK_TYPE_CHOICES = [
        ('internal', 'Internal Django URL'),
        ('external', 'External URL'),
        ('none', 'No Link'),
    ]

    title = models.CharField(max_length=200, help_text="The title of the project.")
    image = models.ImageField(upload_to='emergency_response/projects/', help_text="Project image.")
    alt_text = models.CharField(max_length=255, default="Emergency response project image", help_text="Alt text for the project image.")
    link_type = models.CharField(max_length=10, choices=LINK_TYPE_CHOICES, default='internal', help_text="The type of link for the project.")
    internal_url_name = models.CharField(max_length=100, blank=True, help_text="Django URL name (e.g., 'disaster_preparedness') for internal links.")
    external_url = models.URLField(blank=True, help_text="The full external URL for the project link.")
    order = models.PositiveIntegerField(default=1, help_text="Display order for the projects (1 is first).")
    is_active = models.BooleanField(default=True, help_text="Whether the project is displayed on the page.")

    class Meta:
        ordering = ['order']
        verbose_name = "Emergency Response Project"
        verbose_name_plural = "Emergency Response Projects"

    def __str__(self):
        return self.title

    def get_link_url(self):
        """Returns the correct URL based on the link type."""
        if self.link_type == 'external' and self.external_url:
            return self.external_url
        elif self.link_type == 'internal' and self.internal_url_name:
            try:
                return reverse(self.internal_url_name)
            except NoReverseMatch:
                return '#'
        return '#'

