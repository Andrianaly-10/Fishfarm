from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.views import APIView
from rest_framework.response import Response

from django.contrib.auth.models import User

from .models import (
    Profil, Bassin, Poisson,
    StockPoisson, Alimentation,
    Mortalite, Vente, Cooperative
)

from .serializers import (
    BassinSerializer,
    PoissonSerializer,
    StockPoissonSerializer,
    AlimentationSerializer,
    MortaliteSerializer,
    VenteSerializer,
    InscriptionSerializer,
    AdminUserSerializer,
    CooperativeSerializer
)

# =========================================
# 🔥 GET ROLE
# =========================================
def get_user_role(user):
    if not user or not user.is_authenticated:
        return None
    try:
        return Profil.objects.get(utilisateur=user).role
    except Profil.DoesNotExist:
        return None


# =========================================
# 🔐 INSCRIPTION
# =========================================
class InscriptionView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = InscriptionSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Utilisateur créé"}, status=201)
        return Response(serializer.errors, status=400)


# =========================================
# 🔐 PROFIL
# =========================================
class ProfilView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            profil = Profil.objects.get(utilisateur=request.user)
            return Response({
                "role": profil.role,
                "cooperative": profil.cooperative.id if profil.cooperative else None
            })
        except Profil.DoesNotExist:
            return Response({"error": "Profil introuvable"}, status=404)


# =========================================
# 👑 ADMIN USERS
# =========================================
class AdminUserViewSet(ModelViewSet):
    serializer_class = AdminUserSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if get_user_role(self.request.user) != "admin":
            return User.objects.none()
        return User.objects.all()

    def create(self, request, *args, **kwargs):
        if get_user_role(request.user) != "admin":
            return Response({"error": "Accès refusé"}, status=403)

        username = request.data.get("username")
        email = request.data.get("email")
        password = request.data.get("password")
        role = request.data.get("role")
        cooperative_id = request.data.get("cooperative")

        # 🔥 CREATE USER
        user = User.objects.create_user(
            username=username,
            email=email,
            password=password
        )

        # 🔥 CREATE PROFIL
        profil = Profil.objects.create(
            utilisateur=user,
            role=role
        )

        # 🔥 SI COOPERATIVE → créer coop automatiquement
        if role == "cooperative":
            coop = Cooperative.objects.create(
                nom=username,
                localisation="Madagascar"  # 🔥 IMPORTANT (évite erreur 500)
            )
            profil.cooperative = coop

        # 🔥 SI ELEVEUR → rattacher coop existante
        elif role == "eleveur":
            if cooperative_id:
                profil.cooperative_id = cooperative_id

        profil.save()

        return Response({"message": "Utilisateur créé"}, status=201)

    def update(self, request, *args, **kwargs):
        if get_user_role(request.user) != "admin":
            return Response({"error": "Accès refusé"}, status=403)

        user = self.get_object()

        user.username = request.data.get("username", user.username)
        user.email = request.data.get("email", user.email)

        if request.data.get("password"):
            user.set_password(request.data.get("password"))

        user.save()

        profil, _ = Profil.objects.get_or_create(utilisateur=user)
        profil.role = request.data.get("role", profil.role)
        profil.cooperative_id = request.data.get("cooperative")

        profil.save()

        return Response({"message": "Utilisateur modifié"})


class CooperativeViewSet(ModelViewSet):
    serializer_class = CooperativeSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        role = get_user_role(user)

        # ✅ ADMIN → VOIT TOUT
        if role == "admin" or user.is_superuser:
            return Cooperative.objects.all()

        # ✅ COOPERATIVE → voit elle-même
        if role == "cooperative":
            try:
                profil = Profil.objects.get(utilisateur=user)
                if profil.cooperative:
                    return Cooperative.objects.filter(id=profil.cooperative.id)
            except Profil.DoesNotExist:
                pass

        # ✅ ELEVEUR → IMPORTANT → voir toutes pour select
        return Cooperative.objects.all()
# =========================================
# 🔒 BASSIN
# =========================================
class BassinViewSet(ModelViewSet):
    serializer_class = BassinSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        role = get_user_role(self.request.user)

        if role in ["admin", "cooperative"]:
            return Bassin.objects.all()

        return Bassin.objects.filter(utilisateur=self.request.user)

    def perform_create(self, serializer):
        serializer.save(utilisateur=self.request.user)


# =========================================
# 🔒 POISSON
# =========================================
class PoissonViewSet(ModelViewSet):
    serializer_class = PoissonSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        role = get_user_role(self.request.user)

        if role in ["admin", "cooperative"]:
            return Poisson.objects.all()

        return Poisson.objects.filter(utilisateur=self.request.user)

    def perform_create(self, serializer):
        serializer.save(utilisateur=self.request.user)


# =========================================
# 🔒 STOCK / ALIMENTATION / MORTALITE / VENTE
# =========================================
class StockPoissonViewSet(ModelViewSet):
    serializer_class = StockPoissonSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return StockPoisson.objects.all()


class AlimentationViewSet(ModelViewSet):
    serializer_class = AlimentationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Alimentation.objects.all()


class MortaliteViewSet(ModelViewSet):
    serializer_class = MortaliteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Mortalite.objects.all()


class VenteViewSet(ModelViewSet):
    serializer_class = VenteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Vente.objects.all()


# =========================================
# 🔐 LOGIN JWT
# =========================================
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)

        try:
            profil = Profil.objects.get(utilisateur=self.user)
            data["role"] = profil.role
            data["cooperative"] = profil.cooperative.id if profil.cooperative else None
        except Profil.DoesNotExist:
            data["role"] = None

        return data


class LoginView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer