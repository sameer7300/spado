from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PageViewSet, PageVersionViewSet, MediaAssetViewSet
from .auth_views import AuthUserView

router = DefaultRouter()
router.register(r'pages', PageViewSet, basename='page')
router.register(r'versions', PageVersionViewSet, basename='pageversion')
router.register(r'media', MediaAssetViewSet, basename='media')

app_name = 'pagebuilder'

urlpatterns = [
    path('api/pagebuilder/', include(router.urls)),
    path('api/pagebuilder/auth/user/', AuthUserView.as_view(), name='auth_user'),
    path('api/pagebuilder/upload/', MediaAssetViewSet.as_view({'post': 'upload'}), name='media_upload'),
]
