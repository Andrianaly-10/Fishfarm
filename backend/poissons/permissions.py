from rest_framework.permissions import BasePermission
from .models import Profil

class IsEleveur(BasePermission):
    def has_permission(self, request, view):
        return Profil.objects.filter(
            utilisateur=request.user,
            role='eleveur'
        ).exists()

class IsCooperative(BasePermission):
    def has_permission(self, request, view):
        return Profil.objects.filter(
            utilisateur=request.user,
            role='cooperative'
        ).exists()

class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return Profil.objects.filter(
            utilisateur=request.user,
            role='admin'
        ).exists()