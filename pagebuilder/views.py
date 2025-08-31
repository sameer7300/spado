from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from django.shortcuts import get_object_or_404
from django.db import transaction
from django.contrib.auth.decorators import permission_required
from .models import Page, PageVersion, MediaAsset
from .serializers import (
    PageSerializer, PageCreateSerializer, PageVersionSerializer,
    MediaAssetSerializer, PublishSerializer
)


class PageBuilderPermission(permissions.BasePermission):
    """Custom permission for page builder access"""
    
    def has_permission(self, request, view):
        # Read permissions for published pages are open
        if request.method in permissions.SAFE_METHODS and view.action in ['list', 'retrieve', 'get_published']:
            return True
        
        # Write permissions require authentication and superuser OR staff with permission
        if not request.user.is_authenticated:
            return False
            
        # Superusers have full access
        if request.user.is_superuser:
            return True
            
        # Staff users need specific permission
        return request.user.is_staff and request.user.has_perm('pagebuilder.use_builder')
    
    def has_object_permission(self, request, view, obj):
        # Read permissions for published content
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # Write permissions
        if not request.user.is_authenticated:
            return False
            
        # Superusers have full access
        if request.user.is_superuser:
            return True
            
        # Staff users need specific permission
        return request.user.is_staff and request.user.has_perm('pagebuilder.use_builder')


class PageViewSet(viewsets.ModelViewSet):
    """ViewSet for Page management"""
    queryset = Page.objects.all()
    permission_classes = [PageBuilderPermission]
    
    def get_serializer_class(self):
        if self.action == 'create':
            return PageCreateSerializer
        return PageSerializer
    
    def perform_update(self, serializer):
        serializer.save(updated_by=self.request.user)
    
    @action(detail=True, methods=['get'], url_path='published')
    def get_published(self, request, pk=None):
        """Get published version of a page by slug or id"""
        page = self.get_object()
        published = page.get_published_version()
        
        if not published:
            return Response(
                {"error": "No published version available"},
                status=status.HTTP_404_NOT_FOUND
            )
        
        serializer = PageVersionSerializer(published, context={'request': request})
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'], url_path='by-slug/(?P<slug>[^/.]+)')
    def get_by_slug(self, request, slug=None):
        """Get page by slug"""
        page = get_object_or_404(Page, slug=slug)
        
        # For public access, only return published version
        if not request.user.is_authenticated or not request.user.is_staff:
            published = page.get_published_version()
            if not published:
                return Response(
                    {"error": "Page not found"},
                    status=status.HTTP_404_NOT_FOUND
                )
            return Response({
                'page': PageSerializer(page, context={'request': request}).data,
                'schema': published.schema
            })
        
        # For staff, return full page data
        serializer = PageSerializer(page, context={'request': request})
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'], url_path='versions')
    def create_version(self, request, pk=None):
        """Create a new draft version from current"""
        page = self.get_object()
        
        # Get the latest version to copy from
        latest = page.versions.order_by('-version').first()
        
        if not latest:
            return Response(
                {"error": "No versions found"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Create new draft version
        new_version = PageVersion.objects.create(
            page=page,
            status='draft',
            schema=latest.schema,
            notes=request.data.get('notes', ''),
            created_by=request.user
        )
        
        serializer = PageVersionSerializer(new_version, context={'request': request})
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
    @action(detail=True, methods=['post'], url_path='save-draft')
    def save_draft(self, request, pk=None):
        """Save current schema as draft version"""
        page = self.get_object()
        schema = request.data.get('schema')
        
        if not schema:
            return Response(
                {"error": "Schema is required"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Get or create latest draft version
        latest_draft = page.get_latest_draft()
        
        if latest_draft:
            # Update existing draft
            latest_draft.schema = schema
            latest_draft.save()
            version = latest_draft
        else:
            # Create new draft version
            version = PageVersion.objects.create(
                page=page,
                status='draft',
                schema=schema,
                notes=request.data.get('notes', 'Auto-saved draft'),
                created_by=request.user
            )
        
        return Response({
            "message": "Draft saved successfully",
            "page": PageSerializer(page, context={'request': request}).data,
            "version": PageVersionSerializer(version, context={'request': request}).data
        })
    
    @action(detail=True, methods=['post'], url_path='publish')
    def publish(self, request, pk=None):
        """Publish a page by creating/updating its published version"""
        page = self.get_object()
        
        # Check publish permission
        if not request.user.has_perm('pagebuilder.publish_page') and not request.user.is_superuser:
            return Response(
                {"error": "You don't have permission to publish pages"},
                status=status.HTTP_403_FORBIDDEN
            )
        
        # Get the current schema from request or latest draft
        schema = request.data.get('schema')
        if not schema:
            latest_draft = page.get_latest_draft()
            if latest_draft:
                schema = latest_draft.schema
            else:
                return Response(
                    {"error": "No schema provided and no draft version found"},
                    status=status.HTTP_400_BAD_REQUEST
                )
        
        # Create or update published version
        with transaction.atomic():
            # First save the current state as draft if schema provided
            if request.data.get('schema'):
                page.schema = schema
                page.save()
            
            # Create published version
            published_version = PageVersion.objects.create(
                page=page,
                status='published',
                schema=schema,
                notes=f"Published on {request.data.get('notes', '')}",
                created_by=request.user
            )
            
            # Update page's published_version reference
            page.published_version = published_version.version
            page.save()
        
        return Response({
            "message": "Page published successfully",
            "page": PageSerializer(page, context={'request': request}).data,
            "version": PageVersionSerializer(published_version, context={'request': request}).data
        })
    
    @action(detail=True, methods=['post'], url_path='duplicate')
    def duplicate(self, request, pk=None):
        """Duplicate a page"""
        original_page = self.get_object()
        
        # Create new page with duplicated data
        new_page = Page.objects.create(
            title=f"{original_page.title} (Copy)",
            slug=f"{original_page.slug}-copy-{Page.objects.count() + 1}",
            seo_title=original_page.seo_title,
            meta_description=original_page.meta_description,
            created_by=request.user,
            updated_by=request.user
        )
        
        # Copy latest version
        latest_version = original_page.versions.order_by('-version').first()
        if latest_version:
            PageVersion.objects.create(
                page=new_page,
                status='draft',
                schema=latest_version.schema,
                notes=f"Duplicated from {original_page.title}",
                created_by=request.user
            )
        
        serializer = PageSerializer(new_page, context={'request': request})
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class PageVersionViewSet(viewsets.ModelViewSet):
    """ViewSet for PageVersion management"""
    queryset = PageVersion.objects.all()
    serializer_class = PageVersionSerializer
    permission_classes = [PageBuilderPermission]
    
    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
    
    @action(detail=True, methods=['post'])
    def publish(self, request, pk=None):
        """Publish a version"""
        version = self.get_object()
        
        # Check publish permission
        if not request.user.has_perm('pagebuilder.publish_page') and not request.user.is_superuser:
            return Response(
                {"error": "You don't have permission to publish pages"},
                status=status.HTTP_403_FORBIDDEN
            )
        
        # Validate confirmation
        serializer = PublishSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        with transaction.atomic():
            version.publish()
        
        return Response({
            "message": f"Version {version.version} published successfully",
            "version": PageVersionSerializer(version, context={'request': request}).data
        })
    
    @action(detail=True, methods=['post'])
    def rollback(self, request, pk=None):
        """Rollback to a previous version by publishing it"""
        version = self.get_object()
        
        # Check publish permission
        if not request.user.has_perm('pagebuilder.publish_page') and not request.user.is_superuser:
            return Response(
                {"error": "You don't have permission to rollback pages"},
                status=status.HTTP_403_FORBIDDEN
            )
        
        # Create a new version from this one and publish it
        new_version = PageVersion.objects.create(
            page=version.page,
            schema=version.schema,
            notes=f"Rollback to version {version.version}",
            created_by=request.user
        )
        
        with transaction.atomic():
            new_version.publish()
        
        return Response({
            "message": f"Rolled back to version {version.version}",
            "version": PageVersionSerializer(new_version, context={'request': request}).data
        })
    
    @action(detail=False, methods=['get'], url_path='preview/(?P<page_id>[^/.]+)')
    def preview(self, request, page_id=None):
        """Preview a specific version"""
        version_id = request.query_params.get('version')
        
        if version_id:
            version = get_object_or_404(PageVersion, id=version_id, page_id=page_id)
        else:
            # Get latest draft
            page = get_object_or_404(Page, id=page_id)
            version = page.get_latest_draft()
            if not version:
                return Response(
                    {"error": "No draft version available"},
                    status=status.HTTP_404_NOT_FOUND
                )
        
        serializer = PageVersionSerializer(version, context={'request': request})
        return Response(serializer.data)


class MediaAssetViewSet(viewsets.ModelViewSet):
    """ViewSet for MediaAsset management"""
    queryset = MediaAsset.objects.all()
    serializer_class = MediaAssetSerializer
    permission_classes = [PageBuilderPermission]
    parser_classes = (MultiPartParser, FormParser)
    
    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
    
    @action(detail=False, methods=['post'])
    def upload(self, request):
        """Upload media file"""
        file = request.FILES.get('file')
        
        if not file:
            return Response(
                {"error": "No file provided"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Determine file type based on file extension
        file_name = file.name.lower()
        if file_name.endswith(('.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.svg')):
            file_type = 'image'
        elif file_name.endswith(('.mp4', '.avi', '.mov', '.wmv', '.flv', '.webm', '.mkv')):
            file_type = 'video'
        elif file_name.endswith(('.mp3', '.wav', '.ogg', '.m4a', '.flac')):
            file_type = 'audio'
        elif file_name.endswith(('.pdf', '.doc', '.docx', '.txt', '.rtf')):
            file_type = 'document'
        else:
            file_type = 'other'
        
        # Create media asset
        media = MediaAsset.objects.create(
            file=file,
            file_type=file_type,
            alt_text=request.data.get('alt_text', ''),
            created_by=request.user
        )
        
        serializer = MediaAssetSerializer(media, context={'request': request})
        return Response(serializer.data, status=status.HTTP_201_CREATED)
