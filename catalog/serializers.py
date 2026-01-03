from rest_framework import serializers
from .models import Category, Product

class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.ReadOnlyField(source='category.name')

    class Meta:
        model = Product
        fields = ('id', 'category', 'category_name', 'name', 'description', 'price', 'image_url')
    def validate_image_url(self, image):
        img = Image.open(image)
        if img.width != img.height:
            raise serializers.ValidationError("Image must be square (width == height).")
        return image

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ('id', 'name')
