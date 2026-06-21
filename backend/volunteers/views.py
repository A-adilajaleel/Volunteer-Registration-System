from django.shortcuts import render

from django.contrib.auth.models import User
from rest_framework import generics, status, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView
from django.db.models import Count

from .models import Volunteer
from .serializers import RegisterSerializer, VolunteerSerializer


# ---------- AUTH ----------

class RegisterView(generics.CreateAPIView):
    """Public endpoint - anyone can register as a volunteer"""
    permission_classes = [permissions.AllowAny]
    serializer_class = RegisterSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        volunteer = serializer.save()

        refresh = RefreshToken.for_user(volunteer.user)
        return Response({
            'message': 'Registration successful',
            'refresh': str(refresh),
            'access': str(refresh.access_token),
        }, status=status.HTTP_201_CREATED)


class MyProfileView(APIView):
    """Logged-in user's profile - works for both admin and volunteers"""
    permission_classes = [IsAuthenticated]

    def get(self, request):
        # Admin/staff users don't need a volunteer profile
        if request.user.is_staff:
            return Response({
                'username': request.user.username,
                'email': request.user.email,
                'is_staff': True,
                'full_name': request.user.username,
            })

        try:
            volunteer = request.user.volunteer_profile
        except Volunteer.DoesNotExist:
            return Response({'error': 'No volunteer profile found'}, status=404)
        
        serializer = VolunteerSerializer(volunteer)
        return Response(serializer.data)

# ---------- ADMIN ----------

class IsAdminOrStaff(permissions.BasePermission):
    """Only staff/admin users can access"""
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_staff


class VolunteerListView(generics.ListAPIView):
    """Admin: list all volunteers, with optional filters"""
    permission_classes = [IsAdminOrStaff]
    serializer_class = VolunteerSerializer

    def get_queryset(self):
        queryset = Volunteer.objects.all().order_by('-date_joined')
        status_param = self.request.query_params.get('status')
        skill_param = self.request.query_params.get('skill')
        if status_param:
            queryset = queryset.filter(status=status_param)
        if skill_param:
            queryset = queryset.filter(skill=skill_param)
        return queryset


class VolunteerUpdateStatusView(APIView):
    """Admin: approve or reject a volunteer"""
    permission_classes = [IsAdminOrStaff]

    def patch(self, request, pk):
        try:
            volunteer = Volunteer.objects.get(pk=pk)
        except Volunteer.DoesNotExist:
            return Response({'error': 'Volunteer not found'}, status=404)

        new_status = request.data.get('status')
        if new_status not in ['pending', 'approved', 'rejected']:
            return Response({'error': 'Invalid status'}, status=400)

        volunteer.status = new_status
        volunteer.save()
        serializer = VolunteerSerializer(volunteer)
        return Response(serializer.data)


# ---------- REPORTS ----------

class ReportSummaryView(APIView):
    """Admin: summary stats for dashboard/reports"""
    permission_classes = [IsAdminOrStaff]

    def get(self, request):
        total = Volunteer.objects.count()
        by_status = Volunteer.objects.values('status').annotate(count=Count('id'))
        by_skill = Volunteer.objects.values('skill').annotate(count=Count('id'))
        by_availability = Volunteer.objects.values('availability').annotate(count=Count('id'))

        return Response({
            'total_volunteers': total,
            'by_status': list(by_status),
            'by_skill': list(by_skill),
            'by_availability': list(by_availability),
        })
