from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    BassinViewSet,
    PoissonViewSet,
    StockPoissonViewSet,
    AlimentationViewSet,
    MortaliteViewSet,
    VenteViewSet,
    ProfilView,
    AdminUserViewSet,
    LoginView,
    InscriptionView,
    CooperativeViewSet
)

router = DefaultRouter()

router.register(r'bassins', BassinViewSet, basename='bassin')
router.register(r'poissons', PoissonViewSet, basename='poisson')
router.register(r'stocks', StockPoissonViewSet, basename='stock')
router.register(r'alimentations', AlimentationViewSet, basename='alimentation')
router.register(r'mortalites', MortaliteViewSet, basename='mortalite')
router.register(r'ventes', VenteViewSet, basename='vente')

# ✅ ROUTE CORRECTE
router.register(r'admin/users', AdminUserViewSet, basename='admin-users')

# ✅ COOPERATIVES
router.register(r'cooperatives', CooperativeViewSet, basename='cooperative')

urlpatterns = [
    path('', include(router.urls)),

    path('auth/login/', LoginView.as_view()),
    path('auth/register/', InscriptionView.as_view()),
    path('auth/profile/', ProfilView.as_view()),
]