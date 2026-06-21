from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Volunteer


class RegisterSerializer(serializers.Serializer):
    username = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=6)
    full_name = serializers.CharField(max_length=150)
    phone = serializers.CharField(max_length=15)
    address = serializers.CharField(required=False, allow_blank=True)
    skill = serializers.ChoiceField(choices=Volunteer.SKILL_CHOICES)
    availability = serializers.ChoiceField(choices=Volunteer.AVAILABILITY_CHOICES)

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("Username already exists.")
        return value

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already registered.")
        return value

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
        )
        volunteer = Volunteer.objects.create(
            user=user,
            full_name=validated_data['full_name'],
            phone=validated_data['phone'],
            address=validated_data.get('address', ''),
            skill=validated_data['skill'],
            availability=validated_data['availability'],
        )
        return volunteer

class VolunteerSerializer(serializers.ModelSerializer):
    username = serializers.CharField(
        source='user.username',
        read_only=True
    )

    email = serializers.CharField(
        source='user.email',
        read_only=True
    )

    is_staff = serializers.BooleanField(
        source='user.is_staff',
        read_only=True
    )

    class Meta:
        model = Volunteer

        fields = [
            'id',
            'username',
            'email',
            'is_staff',
            'full_name',
            'phone',
            'address',
            'skill',
            'availability',
            'status',
            'date_joined',
        ]

        read_only_fields = [
            'id',
            'status',
            'date_joined'
        ]