from django.contrib import admin
from .models import *


admin.site.register(Room)
admin.site.register(Machine)
admin.site.register(Position)
admin.site.register(Event)
admin.site.register(MachineEvent)
admin.site.register(Task)
admin.site.register(CurrentTask)
admin.site.register(MachineCurrentTask)
admin.site.register(MachineTasks)
