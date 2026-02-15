from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    register_user, login_user, logout_user, current_user,
    UserProfileViewSet, WishlistViewSet
)

router = DefaultRouter()
router.register(r'profile', UserProfileViewSet, basename='profile')
router.register(r'wishlist', WishlistViewSet, basename='wishlist')

urlpatterns = [
    path('register/', register_user, name='register'),
    path('login/', login_user, name='login'),
    path('logout/', logout_user, name='logout'),
    path('current/', current_user, name='current-user'),
    path('', include(router.urls)),
]
