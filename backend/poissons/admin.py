from django.contrib import admin
from .models import Bassin, Poisson, StockPoisson, Alimentation, Mortalite, Vente

admin.site.register(Bassin)
admin.site.register(Poisson)
admin.site.register(StockPoisson)
admin.site.register(Alimentation)
admin.site.register(Mortalite)
admin.site.register(Vente)