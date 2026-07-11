"""
Users App — Models

WHY CUSTOM USER MODEL?
Django provides a built-in User model, but we extend it using AbstractUser
to add fields specific to our business: phone number, wholesale status, etc.
This MUST be done before the first migration — it can't be changed later easily.

WHAT IS AbstractUser?
It gives us all the default fields (username, email, password, etc.)
plus we can add our own custom fields on top.
"""

from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """
    Custom user model for Aliksha.

    Inherits from AbstractUser which provides:
    - username, email, password (hashed), first_name, last_name
    - is_active, is_staff, is_superuser, date_joined

    We add:
    - phone: customer's phone number
    - is_wholesale: whether this is a wholesale buyer (gets special pricing)
    - whatsapp_number: for WhatsApp order updates
    """
    phone = models.CharField(max_length=15, blank=True)
    is_wholesale = models.BooleanField(default=False)
    whatsapp_number = models.CharField(max_length=15, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'users'

    def __str__(self):
        return f"{self.username} ({self.email})"


class Address(models.Model):
    """
    Stores multiple addresses per user (Home, Office, etc.)

    ForeignKey creates a one-to-many relationship:
    One User → Many Addresses

    related_name='addresses' lets us do: user.addresses.all()
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='addresses')
    label = models.CharField(max_length=50)  # Home, Office, etc.
    line1 = models.CharField(max_length=255)
    line2 = models.CharField(max_length=255, blank=True)
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    pincode = models.CharField(max_length=10)
    is_default = models.BooleanField(default=False)

    class Meta:
        db_table = 'addresses'

    def __str__(self):
        return f"{self.label} — {self.city} ({self.user.username})"
