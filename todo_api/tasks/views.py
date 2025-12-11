from rest_framework import generics
from rest_framework.response import Response
from rest_framework.decorators import api_view
from django.db.models import Sum
from .models import Task
from .serializers import TaskSerializer

class TaskListCreate(generics.ListCreateAPIView):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer

class TaskRetrieveUpdateDelete(generics.RetrieveUpdateDestroyAPIView):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer

@api_view(["GET"])
def task_stats(request):
    total_points = Task.objects.aggregate(Sum("points"))["points__sum"] or 0
    completed_points = Task.objects.filter(completed=True).aggregate(Sum("points"))["points__sum"] or 0
    remaining_points = total_points - completed_points

    # Points per day (for line chart)
    points_per_day = (
        Task.objects
            .order_by("created_at")
            .values("created_at__date")
            .annotate(points=Sum("points"))
    )

    return Response({
        "total_points": total_points,
        "completed_points": completed_points,
        "remaining_points": remaining_points,
        "points_per_day": points_per_day,
    })
