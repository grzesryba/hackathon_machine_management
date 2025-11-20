from rest_framework import viewsets
from .models import *
from .serializers import *


class RoomViewSet(viewsets.ModelViewSet):
    queryset = Room.objects.all()
    serializer_class = RoomSerializer


class MachineViewSet(viewsets.ModelViewSet):
    queryset = Machine.objects.all()
    serializer_class = MachineSerializer


class PositionViewSet(viewsets.ModelViewSet):
    queryset = Position.objects.all()
    serializer_class = PositionSerializer


class EventViewSet(viewsets.ModelViewSet):
    queryset = Event.objects.all()
    serializer_class = EventSerializer


class MachineEventViewSet(viewsets.ModelViewSet):
    queryset = MachineEvent.objects.all()
    serializer_class = MachineEventSerializer


class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer


class CurrentTaskViewSet(viewsets.ModelViewSet):
    queryset = CurrentTask.objects.all()
    serializer_class = CurrentTaskSerializer


class MachineCurrentTaskViewSet(viewsets.ModelViewSet):
    queryset = MachineCurrentTask.objects.all()
    serializer_class = MachineCurrentTaskSerializer


class MachineTasksViewSet(viewsets.ModelViewSet):
    queryset = MachineTasks.objects.all()
    serializer_class = MachineTasksSerializer
