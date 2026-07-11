"""
Users App — Serializers

WHAT IS A SERIALIZER?
A serializer converts Django model instances (Python objects) to JSON
and vice versa. Think of it as a translator between the database and the API.

- ModelSerializer: auto-generates fields from the model
- validate_*: custom validation methods for specific fields
"""

from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Address

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    """Handles user registration — accepts username, email, password, phone."""
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'phone', 'first_name', 'last_name']

    def create(self, validated_data):
        """create_user hashes the password before saving (never store plain text!)."""
        user = User.objects.create_user(**validated_data)
        return user


class UserSerializer(serializers.ModelSerializer):
    """For viewing/updating user profile."""
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name',
                  'phone', 'is_wholesale', 'whatsapp_number', 'date_joined', 'is_staff']
        read_only_fields = ['id', 'username', 'is_wholesale', 'date_joined', 'is_staff']


class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = ['id', 'label', 'line1', 'line2', 'city', 'state', 'pincode', 'is_default']
