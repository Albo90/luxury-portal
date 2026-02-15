from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404
from django.utils import timezone
import random
import string
from .models import Order, OrderItem, Cart, CartItem
from .serializers import OrderSerializer, CartSerializer, CartItemSerializer
from products.models import Product


class OrderViewSet(viewsets.ModelViewSet):
    """ViewSet per gli ordini"""
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related('items__product')
    
    def create(self, request):
        """Crea un nuovo ordine dal carrello"""
        user = request.user
        cart = get_object_or_404(Cart, user=user)
        
        if not cart.items.exists():
            return Response({'error': 'Il carrello è vuoto'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Genera numero ordine
        order_number = ''.join(random.choices(string.ascii_uppercase + string.digits, k=10))
        
        # Calcola totali
        subtotal = cart.get_total()
        shipping_cost = 0 if subtotal > 500 else 20  # Spedizione gratuita sopra 500€
        tax = subtotal * 0.22  # IVA 22%
        total = subtotal + shipping_cost + tax
        
        # Crea ordine
        order = Order.objects.create(
            user=user,
            order_number=order_number,
            payment_method=request.data.get('payment_method'),
            shipping_name=request.data.get('shipping_name'),
            shipping_address=request.data.get('shipping_address'),
            shipping_city=request.data.get('shipping_city'),
            shipping_country=request.data.get('shipping_country'),
            shipping_postal_code=request.data.get('shipping_postal_code'),
            shipping_phone=request.data.get('shipping_phone'),
            subtotal=subtotal,
            shipping_cost=shipping_cost,
            tax=tax,
            total=total,
            notes=request.data.get('notes', '')
        )
        
        # Crea order items
        for cart_item in cart.items.all():
            OrderItem.objects.create(
                order=order,
                product=cart_item.product,
                quantity=cart_item.quantity,
                price=cart_item.product.price
            )
            # Aggiorna stock
            cart_item.product.stock -= cart_item.quantity
            cart_item.product.save()
        
        # Svuota carrello
        cart.items.all().delete()
        
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class CartViewSet(viewsets.ModelViewSet):
    """ViewSet per il carrello"""
    serializer_class = CartSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Cart.objects.filter(user=self.request.user).prefetch_related('items__product')
    
    def get_object(self):
        """Ottieni o crea il carrello dell'utente"""
        cart, created = Cart.objects.get_or_create(user=self.request.user)
        return cart
    
    @action(detail=False, methods=['get'])
    def current(self, request):
        """Ottieni il carrello corrente"""
        cart = self.get_object()
        return Response(CartSerializer(cart).data)
    
    @action(detail=False, methods=['post'])
    def add_item(self, request):
        """Aggiungi prodotto al carrello"""
        cart = self.get_object()
        product_id = request.data.get('product_id')
        quantity = int(request.data.get('quantity', 1))
        
        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response({'error': 'Prodotto non trovato'}, status=status.HTTP_404_NOT_FOUND)
        
        # Controlla disponibilità
        if product.stock < quantity:
            return Response({'error': 'Quantità non disponibile'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Aggiungi o aggiorna item
        cart_item, created = CartItem.objects.get_or_create(
            cart=cart,
            product=product,
            defaults={'quantity': quantity}
        )
        
        if not created:
            cart_item.quantity += quantity
            cart_item.save()
        
        return Response(CartSerializer(cart).data)
    
    @action(detail=False, methods=['post'])
    def update_item(self, request):
        """Aggiorna quantità item nel carrello"""
        cart = self.get_object()
        item_id = request.data.get('item_id')
        quantity = int(request.data.get('quantity', 1))
        
        try:
            cart_item = cart.items.get(id=item_id)
        except CartItem.DoesNotExist:
            return Response({'error': 'Item non trovato'}, status=status.HTTP_404_NOT_FOUND)
        
        if quantity <= 0:
            cart_item.delete()
        else:
            if cart_item.product.stock < quantity:
                return Response({'error': 'Quantità non disponibile'}, status=status.HTTP_400_BAD_REQUEST)
            cart_item.quantity = quantity
            cart_item.save()
        
        return Response(CartSerializer(cart).data)
    
    @action(detail=False, methods=['post'])
    def remove_item(self, request):
        """Rimuovi item dal carrello"""
        cart = self.get_object()
        item_id = request.data.get('item_id')
        
        try:
            cart_item = cart.items.get(id=item_id)
            cart_item.delete()
        except CartItem.DoesNotExist:
            return Response({'error': 'Item non trovato'}, status=status.HTTP_404_NOT_FOUND)
        
        return Response(CartSerializer(cart).data)
    
    @action(detail=False, methods=['post'])
    def clear(self, request):
        """Svuota il carrello"""
        cart = self.get_object()
        cart.items.all().delete()
        return Response({'message': 'Carrello svuotato'})
