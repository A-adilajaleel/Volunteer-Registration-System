from django.db import models
from django.contrib.auth.models import User


class Volunteer(models.Model):
    SKILL_CHOICES = [
        ('teaching', 'Teaching'),
        ('medical', 'Medical'),
        ('event_management', 'Event Management'),
        ('tech_support', 'Tech Support'),
        ('fundraising', 'Fundraising'),
        ('other', 'Other'),
    ]

    AVAILABILITY_CHOICES = [
        ('weekdays', 'Weekdays'),
        ('weekends', 'Weekends'),
        ('both', 'Both'),
    ]

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='volunteer_profile')
    full_name = models.CharField(max_length=150)
    phone = models.CharField(max_length=15)
    address = models.TextField(blank=True)
    skill = models.CharField(max_length=50, choices=SKILL_CHOICES)
    availability = models.CharField(max_length=20, choices=AVAILABILITY_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    date_joined = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.full_name} ({self.status})"