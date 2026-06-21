from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    RegisterView,
    MyProfileView,
    VolunteerListView,
    VolunteerUpdateStatusView,
    ReportSummaryView,
)

urlpatterns = [
    
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('login/refresh/', TokenRefreshView.as_view(), name='login-refresh'),

    
    path('me/', MyProfileView.as_view(), name='my-profile'),

    
    path('admin/volunteers/', VolunteerListView.as_view(), name='volunteer-list'),
    path('admin/volunteers/<int:pk>/status/', VolunteerUpdateStatusView.as_view(), name='volunteer-status'),
    path('admin/reports/summary/', ReportSummaryView.as_view(), name='report-summary'),
]