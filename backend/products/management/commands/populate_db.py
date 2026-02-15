"""
Management command to populate the database with sample luxury data.

Usage:
    python manage.py populate_db
    python manage.py populate_db --clear   # wipe existing data first
"""

from django.core.management.base import BaseCommand
from products.models import Category, Brand, Product


CATEGORIES = [
    {"name": "Orologi",       "slug": "orologi",       "description": "Orologi di lusso"},
    {"name": "Gioielli",      "slug": "gioielli",      "description": "Gioielli esclusivi"},
    {"name": "Borse",         "slug": "borse",         "description": "Borse di alta moda"},
    {"name": "Accessori",     "slug": "accessori",     "description": "Accessori di lusso"},
    {"name": "Profumi",       "slug": "profumi",       "description": "Profumi esclusivi"},
    {"name": "Abbigliamento", "slug": "abbigliamento", "description": "Abbigliamento haute couture"},
]

BRANDS = [
    {"name": "Rolex",        "slug": "rolex",         "country": "Svizzera", "founded_year": 1905},
    {"name": "Cartier",      "slug": "cartier",       "country": "Francia",  "founded_year": 1847},
    {"name": "Louis Vuitton","slug": "louis-vuitton", "country": "Francia",  "founded_year": 1854},
    {"name": "Hermès",       "slug": "hermes",        "country": "Francia",  "founded_year": 1837},
    {"name": "Chanel",       "slug": "chanel",        "country": "Francia",  "founded_year": 1910},
    {"name": "Gucci",        "slug": "gucci",         "country": "Italia",   "founded_year": 1921},
]

PRODUCTS = [
    {
        "name": "Rolex Submariner Date",
        "slug": "rolex-submariner-date",
        "description": "Orologio subacqueo di lusso con corona a vite e lunetta unidirezionale.",
        "category": "orologi",
        "brand": "rolex",
        "price": 12500.00,
        "stock": 5,
        "is_featured": True,
        "material": "Acciaio Oystersteel",
        "color": "Nero",
    },
    {
        "name": "Cartier Love Bracelet",
        "slug": "cartier-love-bracelet",
        "description": "Bracciale iconico in oro con sistema di chiusura a vite.",
        "category": "gioielli",
        "brand": "cartier",
        "price": 6800.00,
        "stock": 10,
        "is_featured": True,
        "material": "Oro giallo 18kt",
    },
    {
        "name": "Louis Vuitton Neverfull MM",
        "slug": "lv-neverfull-mm",
        "description": "Borsa tote iconica con monogramma, spaziosa e versatile.",
        "category": "borse",
        "brand": "louis-vuitton",
        "price": 1750.00,
        "stock": 15,
        "is_featured": False,
        "material": "Canvas Monogram",
        "color": "Marrone",
        "size": "31 x 28.5 x 17 cm",
    },
    {
        "name": "Hermès Kelly Bag",
        "slug": "hermes-kelly-bag",
        "description": "Borsa a mano elegante e raffinata, simbolo di lusso senza tempo.",
        "category": "borse",
        "brand": "hermes",
        "price": 28000.00,
        "stock": 3,
        "is_featured": True,
        "material": "Pelle Togo",
        "color": "Nero",
        "size": "32 cm",
    },
    {
        "name": "Chanel N°5 Eau de Parfum",
        "slug": "chanel-n5-edp",
        "description": "Il profumo più iconico al mondo, elegante e senza tempo.",
        "category": "profumi",
        "brand": "chanel",
        "price": 150.00,
        "stock": 50,
        "is_featured": False,
        "size": "100ml",
    },
    {
        "name": "Gucci Ace Sneakers",
        "slug": "gucci-ace-sneakers",
        "description": "Sneakers in pelle bianca con dettagli verde-rosso-verde.",
        "category": "accessori",
        "brand": "gucci",
        "price": 650.00,
        "stock": 20,
        "is_featured": False,
        "material": "Pelle",
        "color": "Bianco",
    },
]


class Command(BaseCommand):
    help = "Populate the database with sample luxury data"

    def add_arguments(self, parser):
        parser.add_argument(
            "--clear",
            action="store_true",
            help="Delete all existing products, brands and categories before populating",
        )

    def handle(self, *args, **options):
        if options["clear"]:
            Product.objects.all().delete()
            Brand.objects.all().delete()
            Category.objects.all().delete()
            self.stdout.write(self.style.WARNING("Existing data cleared."))

        # Categories
        for data in CATEGORIES:
            _, created = Category.objects.get_or_create(slug=data["slug"], defaults=data)
            if created:
                self.stdout.write(f"  Created category: {data['name']}")

        # Brands
        for data in BRANDS:
            _, created = Brand.objects.get_or_create(slug=data["slug"], defaults=data)
            if created:
                self.stdout.write(f"  Created brand: {data['name']}")

        # Products
        for data in PRODUCTS:
            category_slug = data.pop("category")
            brand_slug = data.pop("brand")
            category = Category.objects.get(slug=category_slug)
            brand = Brand.objects.get(slug=brand_slug)
            _, created = Product.objects.get_or_create(
                slug=data["slug"],
                defaults={**data, "category": category, "brand": brand},
            )
            if created:
                self.stdout.write(f"  Created product: {data['name']}")

        self.stdout.write(self.style.SUCCESS("Database populated successfully."))
