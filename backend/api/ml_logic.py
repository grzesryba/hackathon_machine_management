import pandas as pd
import numpy as np
from datetime import date, timedelta
from sklearn.ensemble import RandomForestRegressor
from django.apps import apps

def train_and_predict_machine_status(target_machine_id):
    print(f"🎯 Uruchamiam ML WYŁĄCZNIE dla historii maszyny ID: {target_machine_id}...")

    # Lazy loading modeli (żeby uniknąć błędów importu)
    Machine = apps.get_model('api', 'Machine')
    MachineEvent = apps.get_model('api', 'MachineEvent')
    
    FAULT_EVENT_NAME = "Awaria"
    SERVICE_EVENT_NAME = "Serwis"


    events = MachineEvent.objects.filter( #pobieram dane i sortuje
        machine__id=target_machine_id,
        event_ref__name__in=[FAULT_EVENT_NAME, SERVICE_EVENT_NAME]
    ).order_by('event_date').values(
        'event_date', 'event_ref__name'
    )

    #print(events)

    if not events:
        print(f"Maszyna {target_machine_id} nie ma historii. Nie można wytrenować modelu.")
        return

    # 2. PRZETWARZANIE DANYCH (Szukamy cykli Serwis -> Awaria)
    df = pd.DataFrame(list(events))
    training_data = []
    
    last_service_date = None
    
    # Iterujemy przez zdarzenia tej jednej maszyny
    for _, row in df.iterrows():
        event_type = row['event_ref__name']
        event_date = row['event_date']
        
        if event_type == SERVICE_EVENT_NAME:
            last_service_date = event_date
        
        elif event_type == FAULT_EVENT_NAME and last_service_date:
            # Obliczamy ile dni maszyna wytrzymała
            days_survived = (event_date - last_service_date).days
            
            if days_survived > 0:
                training_data.append({
                    'machine_id': target_machine_id, # Stała wartość, bo uczymy tylko dla niej
                    'days_to_failure': days_survived
                })
            

            last_service_date = event_date 

    if not training_data:
        print(f"Maszyna {target_machine_id} ma za mało pełnych cykli (Serwis->Awaria) do nauki.")
        return

    train_df = pd.DataFrame(training_data)
    
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(train_df[['machine_id']], train_df['days_to_failure'])

    try:
        target_machine = Machine.objects.get(pk=target_machine_id)
    except Machine.DoesNotExist:
        print("Maszyna nie istnieje.")
        return

    last_event = MachineEvent.objects.filter(machine=target_machine).order_by('-event_date').first()
    today = date.today()
    
    if last_event:
        days_since_last_event = (today - last_event.event_date).days
    else:
        days_since_last_event = 0

    predicted_lifespan = model.predict([[target_machine_id]])[0]
    
    days_remaining = predicted_lifespan - days_since_last_event
    if days_remaining < 0: days_remaining = 0

    if predicted_lifespan > 0:
        condition = (days_remaining / predicted_lifespan) * 100
    else:
        condition = 0
        
    target_machine.machine_condition = int(condition)
    target_machine.predicted_failure_date = today + timedelta(days=days_remaining)
    target_machine.save()
    
    print(f"✅ SUKCES! Maszyna {target_machine.id} przeliczona.")
    print(f"   Średnia żywotność: {int(predicted_lifespan)} dni")
    print(f"   Dni od ostatniego zdarzenia: {days_since_last_event}")
    print(f"   Pozostało dni: {int(days_remaining)}")
    print(f"   Nowy Condition: {int(condition)}%")