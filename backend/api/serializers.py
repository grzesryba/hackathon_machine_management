from rest_framework import serializers
from .models import *


class RoomSerializer(serializers.ModelSerializer):
    class Meta:
        model = Room
        fields = "__all__"


class MachineSerializer(serializers.ModelSerializer):
    class Meta:
        model = Machine
        fields = "__all__"


class PositionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Position
        fields = "__all__"


class EventSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = "__all__"

class MachineEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = MachineEvent
        fields = "__all__"


class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = "__all__"


class CurrentTaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = CurrentTask
        fields = "__all__"


class MachineCurrentTaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = MachineCurrentTask
        fields = "__all__"


class MachineTasksSerializer(serializers.ModelSerializer):
    class Meta:
        model = MachineTasks
        fields = "__all__"
