from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from django.views import View
import json

@method_decorator(csrf_exempt, name='dispatch')
class AuthUserView(View):
    def get(self, request):
        if request.user.is_authenticated:
            return JsonResponse({
                'id': request.user.id,
                'username': request.user.username,
                'is_superuser': request.user.is_superuser,
            })
        else:
            return JsonResponse({'error': 'Not authenticated'}, status=401)

# Add this to your pagebuilder/urls.py:
# from django.urls import path
# from .auth_views import AuthUserView
# 
# urlpatterns = [
#     path('auth/user/', AuthUserView.as_view(), name='auth_user'),
#     # ... other pagebuilder URLs
# ]
