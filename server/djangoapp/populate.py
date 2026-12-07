from .models import CarMake, CarModel

def initiate():
    catalogue = {
        'Toyota': [('Camry', 'SEDAN'), ('Corolla', 'SEDAN'), ('RAV4', 'SUV')],
        'Honda': [('Civic', 'SEDAN'), ('Accord', 'SEDAN'), ('CR-V', 'SUV')],
        'Ford': [('Mustang', 'COUPE'), ('Explorer', 'SUV'), ('Escape', 'SUV')],
        'Chevrolet': [('Malibu', 'SEDAN'), ('Equinox', 'SUV'), ('Camaro', 'COUPE')],
        'BMW': [('3 Series', 'SEDAN'), ('X5', 'SUV')]
    }
    for make_name, models in catalogue.items():
        make, _ = CarMake.objects.get_or_create(name=make_name, defaults={'description': f'{make_name} vehicles'})
        for model_name, kind in models:
            for year in range(2015, 2024):
                CarModel.objects.get_or_create(make=make, name=model_name, year=year,
                                               defaults={'type': kind})
