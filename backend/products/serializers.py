from rest_framework import serializers
from .models import Category, Brand, Product, ProductImage, Review


class CategorySerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    # Curated images per slug (used when no image is uploaded)
    _PLACEHOLDER_IMAGES = {
        'orologi':      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700&q=80&auto=format',
        'gioielli':     'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=700&q=80&auto=format',
        'borse':        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80&auto=format',
        'accessori':    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80&auto=format',
        'profumi':      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700&q=80&auto=format',
        'abbigliamento':'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&q=80&auto=format',
    }

    class Meta:
        model = Category
        fields = '__all__'

    def get_image(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return self._PLACEHOLDER_IMAGES.get(obj.slug)


class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = '__all__'


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ['id', 'image', 'is_primary', 'created_at']


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = '__all__'


class ProductListSerializer(serializers.ModelSerializer):
    """Serializer per lista prodotti (leggero)"""
    category_name = serializers.CharField(source='category.name', read_only=True)
    brand_name = serializers.CharField(source='brand.name', read_only=True)
    primary_image = serializers.SerializerMethodField()
    average_rating = serializers.SerializerMethodField()

    # Curated images per slug (used when no image is uploaded)
    _PLACEHOLDER_IMAGES = {
        'rolex-submariner-date': 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700&q=80&auto=format',
        'cartier-love-bracelet': 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=700&q=80&auto=format',
        'lv-neverfull-mm':       'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&q=80&auto=format',
        'hermes-kelly-bag':      'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=700&q=80&auto=format',
        'chanel-n5-edp':         'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700&q=80&auto=format',
        'gucci-ace-sneakers':    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80&auto=format',
    }

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'price', 'category_name',
            'brand_name', 'primary_image', 'is_available',
            'is_featured', 'average_rating'
        ]

    def get_primary_image(self, obj):
        primary = obj.images.filter(is_primary=True).first()
        if primary:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(primary.image.url)
            return primary.image.url
        return self._PLACEHOLDER_IMAGES.get(obj.slug)
    
    def get_average_rating(self, obj):
        reviews = obj.reviews.all()
        if reviews:
            return sum(r.rating for r in reviews) / len(reviews)
        return None


class ProductDetailSerializer(serializers.ModelSerializer):
    """Serializer per dettaglio prodotto (completo)"""
    category = CategorySerializer(read_only=True)
    brand = BrandSerializer(read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)
    reviews = ReviewSerializer(many=True, read_only=True)
    average_rating = serializers.SerializerMethodField()
    total_reviews = serializers.SerializerMethodField()
    primary_image = serializers.SerializerMethodField()

    # Same placeholders as ProductListSerializer
    _PLACEHOLDER_IMAGES = {
        'rolex-submariner-date': 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=900&q=85&auto=format',
        'cartier-love-bracelet': 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=900&q=85&auto=format',
        'lv-neverfull-mm':       'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=85&auto=format',
        'hermes-kelly-bag':      'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=900&q=85&auto=format',
        'chanel-n5-edp':         'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=900&q=85&auto=format',
        'gucci-ace-sneakers':    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85&auto=format',
    }

    class Meta:
        model = Product
        fields = '__all__'

    def get_primary_image(self, obj):
        primary = obj.images.filter(is_primary=True).first() or obj.images.first()
        if primary:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(primary.image.url)
            return primary.image.url
        return self._PLACEHOLDER_IMAGES.get(obj.slug)

    def get_average_rating(self, obj):
        reviews = obj.reviews.all()
        if reviews:
            return sum(r.rating for r in reviews) / len(reviews)
        return None

    def get_total_reviews(self, obj):
        return obj.reviews.count()
