from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from .models import UserProfile, Wishlist
from .serializers import (
    UserSerializer, UserProfileSerializer, 
    UserRegistrationSerializer, WishlistSerializer
)


@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    """Registrazione nuovo utente"""
    serializer = UserRegistrationSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response({
            'user': UserSerializer(user).data,
            'message': 'Registrazione completata con successo'
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_user(request):
    """Login utente"""
    username = request.data.get('username')
    password = request.data.get('password')
    
    user = authenticate(username=username, password=password)
    if user:
        login(request, user)
        return Response({
            'user': UserSerializer(user).data,
            'message': 'Login effettuato con successo'
        })
    return Response({
        'error': 'Credenziali non valide'
    }, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_user(request):
    """Logout utente"""
    logout(request)
    return Response({'message': 'Logout effettuato con successo'})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_user(request):
    """Ottiene l'utente corrente"""
    return Response(UserSerializer(request.user).data)


class UserProfileViewSet(viewsets.ModelViewSet):
    """ViewSet per il profilo utente"""
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return UserProfile.objects.filter(user=self.request.user)
    
    def get_object(self):
        return self.request.user.profile


class WishlistViewSet(viewsets.ModelViewSet):
    """ViewSet per la wishlist"""
    serializer_class = WishlistSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Wishlist.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
    
    @action(detail=False, methods=['post'])
    def toggle(self, request):
        """Aggiungi/Rimuovi prodotto dalla wishlist"""
        product_id = request.data.get('product_id')
        if not product_id:
            return Response({'error': 'product_id richiesto'}, status=status.HTTP_400_BAD_REQUEST)
        
        wishlist_item = Wishlist.objects.filter(user=request.user, product_id=product_id).first()
        
        if wishlist_item:
            wishlist_item.delete()
            return Response({'message': 'Prodotto rimosso dalla wishlist', 'in_wishlist': False})
        else:
            Wishlist.objects.create(user=request.user, product_id=product_id)
            return Response({'message': 'Prodotto aggiunto alla wishlist', 'in_wishlist': True})
