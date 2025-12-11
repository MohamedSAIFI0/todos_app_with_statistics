from django.urls import path
from . import views

urlpatterns = [
    path('tasks/', views.TaskListCreate.as_view()),
    path('tasks/<int:pk>/', views.TaskRetrieveUpdateDelete.as_view()),
    path('stats/', views.task_stats),  # ← for graphs
]
