from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import *

router = DefaultRouter()
router.register("rooms", RoomViewSet, basename="rooms")
router.register("machines", MachineViewSet, basename="machines")
router.register("positions", PositionViewSet, basename="positions")
router.register("events", EventViewSet, basename="events")
router.register("machine-events", MachineEventViewSet, basename="machine-events")
router.register("tasks", TaskViewSet, basename="tasks")
router.register("current-tasks", CurrentTaskViewSet, basename="current-tasks")
router.register("machine-current-tasks", MachineCurrentTaskViewSet, basename="machine-current-tasks")
router.register("machine-tasks", MachineTasksViewSet, basename="machine-tasks")

urlpatterns = [
    path("", include(router.urls)),
]
