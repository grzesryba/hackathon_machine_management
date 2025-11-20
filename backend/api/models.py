from django.db import models


class Room(models.Model):
    name = models.CharField(max_length=200)

    def __str__(self):
        return self.name


class Machine(models.Model):
    active = models.BooleanField(default=True)
    machine_condition = models.IntegerField()

    def __str__(self):
        return f"Machine {self.id}"


class Position(models.Model):
    machine = models.ForeignKey(Machine, on_delete=models.CASCADE, related_name="positions")
    room = models.ForeignKey(Room, on_delete=models.CASCADE, related_name="positions")
    x = models.IntegerField()
    y = models.IntegerField()


class Event(models.Model):
    name = models.CharField(max_length=200)

    def __str__(self):
        return self.name


class MachineEvent(models.Model):
    machine = models.ForeignKey(Machine, on_delete=models.CASCADE, related_name="events")
    event_date = models.DateField()
    desc = models.TextField()
    event_ref = models.ForeignKey(Event, on_delete=models.SET_NULL, null=True, blank=True,
                                  related_name="machine_events")


class Task(models.Model):
    desc = models.TextField()

    def __str__(self):
        return self.desc[:50]


class CurrentTask(models.Model):
    extra_desc = models.TextField(blank=True, null=True)
    priority = models.IntegerField(default=0)


class MachineCurrentTask(models.Model):
    machine = models.ForeignKey(Machine, on_delete=models.CASCADE, related_name="current_tasks")
    current_task = models.ForeignKey(CurrentTask, on_delete=models.CASCADE, related_name="machines")
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()


class MachineTasks(models.Model):
    machine = models.ForeignKey(Machine, on_delete=models.CASCADE, related_name="possible_tasks")
    task = models.ForeignKey(Task, on_delete=models.CASCADE, related_name="machines")
