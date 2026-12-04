from django.db import models
from django.contrib.auth.models import User

class Profile(models.Model):
    ROLE_CHOICES = (
        ('UNASSIGNED', 'Unassigned'),
        ('DONOR', 'Donor'),
        ('NGO', 'NGO/Volunteer'),
        ('RECEIVER', 'Receiver')
    )
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    role = models.CharField(max_length=15, choices=ROLE_CHOICES, default='UNASSIGNED')
    address = models.CharField(max_length=255, blank=True)
    phone_number = models.CharField(max_length=15, blank=True)

    def __str__(self):
        return f"{self.user.username} - {self.role}"

class Item(models.Model):
    STATUS_CHOICES = (
        ('PENDING', 'Pending'),
        ('ACCEPTED', 'Accepted'),
        ('PICKED_UP', 'Picked Up'),
        ('DELIVERED', 'Delivered')
    )
    ITEM_TYPES = (
        ('FOOD', 'Food'),
        ('CLOTHES', 'Clothes'),
        ('BOOKS', 'Books'),
        ('OTHER', 'Other')
    )

    title = models.CharField(max_length=100)
    description = models.TextField()
    item_type = models.CharField(max_length=10, choices=ITEM_TYPES)
    quantity = models.CharField(max_length=50)
    location = models.CharField(max_length=255)
    
    # is_request=False means it's a donation. True means an NGO/Receiver is requesting it.
    is_request = models.BooleanField(default=False)
    
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='PENDING')
    urgency_score = models.IntegerField(default=0) # AI calculated priority
    
    created_by = models.ForeignKey(User, related_name='items_created', on_delete=models.CASCADE)
    accepted_by = models.ForeignKey(User, related_name='items_accepted', null=True, blank=True, on_delete=models.SET_NULL)
    volunteer = models.ForeignKey(User, related_name='items_volunteering', null=True, blank=True, on_delete=models.SET_NULL)
    
    pickup_time = models.DateTimeField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title} ({'Request' if self.is_request else 'Donation'})"

class Notification(models.Model):
    recipient = models.ForeignKey(User, related_name='notifications', on_delete=models.CASCADE)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Notification for {self.recipient.username}"

class Message(models.Model):
    sender = models.ForeignKey(User, related_name='sent_messages', on_delete=models.CASCADE)
    receiver = models.ForeignKey(User, related_name='received_messages', on_delete=models.CASCADE)
    content = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Message from {self.sender.username} to {self.receiver.username}"
