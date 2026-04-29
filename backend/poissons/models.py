from django.db import models
from django.contrib.auth.models import User


# =========================================
# 🏢 COOPERATIVE
# =========================================
class Cooperative(models.Model):
    nom = models.CharField(max_length=100)
    localisation = models.CharField(max_length=255, blank=True, null=True)

    def __str__(self):
        return self.nom


# =========================================
# 👤 PROFIL UTILISATEUR (AMÉLIORÉ)
# =========================================
class Profil(models.Model):
    ROLE_CHOICES = [
        ('eleveur', 'Eleveur'),
        ('cooperative', 'Cooperative'),
        ('admin', 'Admin'),
    ]

    utilisateur = models.OneToOneField(User, on_delete=models.CASCADE)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)

    # 🔥 lien vers cooperative (uniquement pour eleveur)
    cooperative = models.ForeignKey(
        Cooperative,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="eleveurs"
    )

    def __str__(self):
        return f"{self.utilisateur.username} - {self.role}"


# =========================================
# 🔵 BASSIN
# =========================================
class Bassin(models.Model):
    nom = models.CharField(max_length=100)
    capacite = models.PositiveIntegerField()
    localisation = models.CharField(max_length=255)
    type_eau = models.CharField(max_length=50)

    date_creation = models.DateTimeField(auto_now_add=True)

    utilisateur = models.ForeignKey(User, on_delete=models.CASCADE)

    # 🔥 AJOUT PRO (optimisation requêtes)
    cooperative = models.ForeignKey(
        Cooperative,
        on_delete=models.CASCADE,
        null=True,
        blank=True
    )

    def __str__(self):
        return self.nom


# =========================================
# 🐟 POISSON
# =========================================
class Poisson(models.Model):
    nom = models.CharField(max_length=100)
    type = models.CharField(max_length=100)
    poids_moyen = models.FloatField()

    date_creation = models.DateTimeField(auto_now_add=True)

    utilisateur = models.ForeignKey(User, on_delete=models.CASCADE)

    def __str__(self):
        return self.nom


# =========================================
# 📦 STOCK POISSON
# =========================================
class StockPoisson(models.Model):
    bassin = models.ForeignKey(Bassin, on_delete=models.CASCADE)
    poisson = models.ForeignKey(Poisson, on_delete=models.CASCADE)

    quantite = models.PositiveIntegerField()
    date_entree = models.DateField()

    class Meta:
        unique_together = ('bassin', 'poisson')

    def __str__(self):
        return f"{self.poisson.nom} - {self.bassin.nom}"


# =========================================
# 🍽️ ALIMENTATION
# =========================================
class Alimentation(models.Model):
    bassin = models.ForeignKey(Bassin, on_delete=models.CASCADE)

    type_nourriture = models.CharField(max_length=100)
    quantite = models.FloatField()
    date = models.DateField()

    def __str__(self):
        return f"{self.bassin.nom} - {self.type_nourriture}"


# =========================================
# ☠️ MORTALITÉ
# =========================================
class Mortalite(models.Model):
    bassin = models.ForeignKey(Bassin, on_delete=models.CASCADE)

    nombre_morts = models.PositiveIntegerField()
    cause = models.CharField(max_length=255)
    date = models.DateField()

    def __str__(self):
        return f"{self.bassin.nom} - {self.nombre_morts}"


# =========================================
# 💰 VENTE
# =========================================
class Vente(models.Model):
    bassin = models.ForeignKey(Bassin, on_delete=models.CASCADE)
    poisson = models.ForeignKey(Poisson, on_delete=models.CASCADE)

    quantite = models.PositiveIntegerField()
    prix_unitaire = models.FloatField()

    date = models.DateField()

    @property
    def prix_total(self):
        return self.quantite * self.prix_unitaire

    def __str__(self):
        return f"{self.poisson.nom} - {self.quantite}"