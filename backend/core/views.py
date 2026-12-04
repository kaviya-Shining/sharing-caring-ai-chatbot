from rest_framework import viewsets, permissions, status, generics
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from django.contrib.auth.models import User
from django.db.models import Q
from .models import Item, Profile, Notification, Message
from .serializers import UserSerializer, ItemSerializer, UserRegisterSerializer, UserLoginSerializer, ProfileSerializer, NotificationSerializer, MessageSerializer

class RegisterView(generics.GenericAPIView):
    serializer_class = UserRegisterSerializer
    permission_classes = [permissions.AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        token, _ = Token.objects.get_or_create(user=user)
        return Response({
            "user": UserSerializer(user, context=self.get_serializer_context()).data,
            "token": token.key
        })

class LoginView(generics.GenericAPIView):
    serializer_class = UserLoginSerializer
    permission_classes = [permissions.AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data
        token, _ = Token.objects.get_or_create(user=user)
        return Response({
            "user": UserSerializer(user, context=self.get_serializer_context()).data,
            "token": token.key
        })

class ProfileUpdateView(generics.UpdateAPIView):
    serializer_class = ProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user.profile

class UserViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer

class ItemViewSet(viewsets.ModelViewSet):
    queryset = Item.objects.all()
    serializer_class = ItemSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        user = self.request.user
        if not user.is_authenticated:
            user = User.objects.first() # Fallback for testing if no auth provided
            
        is_request = serializer.validated_data.get('is_request', False)
        urgency = 0
        if is_request:
            desc = serializer.validated_data.get('description', '').lower()
            if 'urgent' in desc or 'emergency' in desc or 'immediately' in desc:
                urgency = 8
            elif 'needed' in desc:
                urgency = 5
        
        serializer.save(created_by=user, urgency_score=urgency)

    @action(detail=False, methods=['get'])
    def feed(self, request):
        items = Item.objects.filter(status='PENDING').order_by('-urgency_score', '-created_at')
        serializer = self.get_serializer(items, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def accept(self, request, pk=None):
        item = self.get_object()
        user_role = request.user.profile.role
        
        if item.status != 'PENDING':
            return Response({'detail': 'Item is not pending.'}, status=status.HTTP_400_BAD_REQUEST)
            
        if item.is_request:
            if user_role not in ['DONOR']:
                return Response({'detail': 'Only Donors can accept requests.'}, status=status.HTTP_403_FORBIDDEN)
            item.accepted_by = request.user
            item.status = 'ACCEPTED'
        else:
            if user_role not in ['NGO', 'RECEIVER', 'VOLUNTEER']:
                return Response({'detail': 'Only NGOs or Volunteers can accept donations.'}, status=status.HTTP_403_FORBIDDEN)
            item.accepted_by = request.user
            item.status = 'ACCEPTED'
            
        item.save()
        
        # Create notification for creator
        action_word = "accepted" if item.is_request else "claimed"
        Notification.objects.create(
            recipient=item.created_by,
            message=f"Your {'request' if item.is_request else 'donation'} '{item.title}' has been {action_word} by {request.user.username}."
        )
        
        return Response(self.get_serializer(item).data)

class NotificationViewSet(viewsets.ModelViewSet):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(recipient=self.request.user).order_by('-created_at')

    @action(detail=True, methods=['post'])
    def mark_read(self, request, pk=None):
        notification = self.get_object()
        notification.is_read = True
        notification.save()
        return Response({'status': 'marked as read'})

class MessageViewSet(viewsets.ModelViewSet):
    serializer_class = MessageSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        return Message.objects.filter(Q(sender=user) | Q(receiver=user)).order_by('timestamp')

    def perform_create(self, serializer):
        serializer.save(sender=self.request.user)
