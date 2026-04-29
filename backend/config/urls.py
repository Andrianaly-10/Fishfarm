from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView

from poissons.views import ProfilView

urlpatterns = [
    path('admin/', admin.site.urls),

    # API principale
    path('api/', include('poissons.urls')),

    # AUTH
    path('api/login/', TokenObtainPairView.as_view()),
    path('api/register/', include('accounts.urls')),
    path('api/profile/', ProfilView.as_view()),
]