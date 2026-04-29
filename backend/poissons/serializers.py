from rest_framework import serializers
from .models import Bassin, Poisson, StockPoisson, Alimentation, Mortalite, Vente, Profil
from django.contrib.auth.models import User


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']


class ProfilSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profil
        fields = ['role']


class InscriptionSerializer(serializers.ModelSerializer):
    role = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'role']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        role = validated_data.pop('role')
        user = User.objects.create_user(**validated_data)
        Profil.objects.create(utilisateur=user, role=role)
        return user


class BassinSerializer(serializers.ModelSerializer):
    utilisateur = UserSerializer(read_only=True)

    class Meta:
        model = Bassin
        fields = '__all__'


class PoissonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Poisson
        fields = "__all__"
        read_only_fields = ["utilisateur"]


class StockPoissonSerializer(serializers.ModelSerializer):
    bassin_nom = serializers.ReadOnlyField(source='bassin.nom')
    poisson_nom = serializers.ReadOnlyField(source='poisson.nom')

    class Meta:
        model = StockPoisson
        fields = '__all__'


class AlimentationSerializer(serializers.ModelSerializer):
    bassin_nom = serializers.ReadOnlyField(source='bassin.nom')

    class Meta:
        model = Alimentation
        fields = '__all__'


class MortaliteSerializer(serializers.ModelSerializer):
    bassin_nom = serializers.ReadOnlyField(source='bassin.nom')

    class Meta:
        model = Mortalite
        fields = '__all__'


class VenteSerializer(serializers.ModelSerializer):
    bassin_nom = serializers.ReadOnlyField(source='bassin.nom')
    poisson_nom = serializers.ReadOnlyField(source='poisson.nom')
    prix_total = serializers.ReadOnlyField()  # ✅ AJOUT
    date = serializers.DateField()
    class Meta:
        model = Vente
        fields = '__all__'

from django.contrib.auth.models import User

class AdminUserSerializer(serializers.ModelSerializer):
    role = serializers.CharField(source="profil.role")

    class Meta:
        model = User
        fields = ["id", "username", "email", "role"]

    def update(self, instance, validated_data):
        profil_data = validated_data.pop("profil", {})

        instance.username = validated_data.get("username", instance.username)
        instance.email = validated_data.get("email", instance.email)
        instance.save()

        if "role" in profil_data:
            profil = Profil.objects.get(utilisateur=instance)
            profil.role = profil_data["role"]
            profil.save()

        return instance
    
from .models import Cooperative

class CooperativeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cooperative
        fields = '__all__'