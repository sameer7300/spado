from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Page, PageVersion, MediaAsset


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']


class MediaAssetSerializer(serializers.ModelSerializer):
    url = serializers.SerializerMethodField()
    
    class Meta:
        model = MediaAsset
        fields = ['id', 'file', 'url', 'alt_text', 'created_by', 'created_at']
        read_only_fields = ['created_by', 'created_at']
    
    def get_url(self, obj):
        request = self.context.get('request')
        if obj.file and request:
            return request.build_absolute_uri(obj.file.url)
        return None


class PageVersionSerializer(serializers.ModelSerializer):
    created_by = UserSerializer(read_only=True)
    
    class Meta:
        model = PageVersion
        fields = ['id', 'version', 'status', 'schema', 'notes', 'created_at', 'created_by']
        read_only_fields = ['version', 'created_at', 'created_by']
    
    def validate_schema(self, value):
        """Validate the schema structure"""
        if not isinstance(value, dict):
            raise serializers.ValidationError("Schema must be a valid JSON object")
        
        # Basic schema validation
        if 'sections' in value and not isinstance(value['sections'], list):
            raise serializers.ValidationError("Sections must be an array")
        
        return value


class PageSerializer(serializers.ModelSerializer):
    created_by = UserSerializer(read_only=True)
    updated_by = UserSerializer(read_only=True)
    latest_draft = serializers.SerializerMethodField()
    published_version_data = serializers.SerializerMethodField()
    schema = serializers.SerializerMethodField()
    status = serializers.SerializerMethodField()
    
    class Meta:
        model = Page
        fields = [
            'id', 'title', 'slug', 'seo_title', 'meta_description', 'og_image',
            'published_version', 'created_by', 'updated_by', 'created_at', 'updated_at',
            'latest_draft', 'published_version_data', 'schema', 'status'
        ]
        read_only_fields = ['created_by', 'updated_by', 'created_at', 'updated_at']
    
    def get_latest_draft(self, obj):
        draft = obj.get_latest_draft()
        if draft:
            return PageVersionSerializer(draft, context=self.context).data
        return None
    
    def get_published_version_data(self, obj):
        published = obj.get_published_version()
        if published:
            return PageVersionSerializer(published, context=self.context).data
        return None
    
    def get_schema(self, obj):
        """Get schema from latest draft or published version"""
        latest_draft = obj.get_latest_draft()
        if latest_draft:
            return latest_draft.schema
        
        published = obj.get_published_version()
        if published:
            return published.schema
        
        return {'sections': []}
    
    def get_status(self, obj):
        """Get status from latest draft or published version"""
        latest_draft = obj.get_latest_draft()
        if latest_draft:
            return latest_draft.status
        
        published = obj.get_published_version()
        if published:
            return published.status
        
        return 'draft'


class PageCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Page
        fields = ['title', 'slug']
    
    def validate_slug(self, value):
        if Page.objects.filter(slug=value).exists():
            raise serializers.ValidationError("A page with this slug already exists")
        return value
    
    def create(self, validated_data):
        user = self.context['request'].user
        validated_data['created_by'] = user
        validated_data['updated_by'] = user
        page = super().create(validated_data)
        
        # Create initial draft version
        PageVersion.objects.create(
            page=page,
            status='draft',
            schema={
                'sections': [],
                'settings': {
                    'fullWidth': False,
                    'backgroundColor': '#ffffff'
                }
            },
            created_by=user
        )
        
        return page


class PublishSerializer(serializers.Serializer):
    """Serializer for publishing a version"""
    confirm = serializers.BooleanField(required=True)
    
    def validate_confirm(self, value):
        if not value:
            raise serializers.ValidationError("Confirmation required to publish")
        return value
