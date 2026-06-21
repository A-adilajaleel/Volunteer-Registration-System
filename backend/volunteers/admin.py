from django.contrib import admin
from .models import Volunteer


@admin.register(Volunteer)
class VolunteerAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'phone', 'skill', 'availability', 'status', 'date_joined')
    list_filter = ('status', 'skill', 'availability')
    search_fields = ('full_name', 'phone', 'user__username', 'user__email')
    list_editable = ('status',)
    ordering = ('-date_joined',)