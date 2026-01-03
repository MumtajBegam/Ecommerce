from django.urls import path
from .views import CategoryList, ProductList, ProductDetail, ProductListCreate

urlpatterns = [
    path('categories/', CategoryList.as_view(), name='category-list'),
    # path('products/', ProductList.as_view(), name='product-list'),
    path('products/<int:pk>/', ProductDetail.as_view(), name='product-detail'),
    path('products/', ProductListCreate.as_view(), name='product-list-create'),
]
