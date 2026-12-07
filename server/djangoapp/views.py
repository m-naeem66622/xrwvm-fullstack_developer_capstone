import json
import logging
from django.http import JsonResponse
from django.contrib.auth import login, authenticate, logout
from django.contrib.auth.models import User
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_GET, require_POST
from django.shortcuts import render
from .models import CarMake, CarModel
from . import restapis

logger = logging.getLogger(__name__)

def _body(request):
    try:
        return json.loads(request.body.decode('utf-8') or '{}')
    except (ValueError, UnicodeDecodeError):
        return {}

@csrf_exempt
@require_POST
def login_user(request):
    data = _body(request)
    username = data.get('userName') or data.get('username') or ''
    password = data.get('password') or ''
    user = authenticate(request, username=username, password=password)
    if user is None:
        return JsonResponse({'userName': username, 'status': 'Invalid credentials'}, status=401)
    login(request, user)
    return JsonResponse({'userName': username, 'status': 'Authenticated'})

@csrf_exempt
@require_GET
def logout_request(request):
    logout(request)
    return JsonResponse({'userName': '', 'status': 'Logged out'})

@csrf_exempt
@require_POST
def registration(request):
    data = _body(request)
    username = data.get('username') or data.get('userName')
    password = data.get('password')
    email = data.get('email', '')
    first = data.get('firstName', '')
    last = data.get('lastName', '')
    if not username or not password:
        return JsonResponse({'status': 'error', 'message': 'Username and password are required'}, status=400)
    if User.objects.filter(username=username).exists():
        return JsonResponse({'status': 'error', 'message': 'Username already exists'}, status=409)
    user = User.objects.create_user(username=username, password=password, email=email,
                                    first_name=first, last_name=last)
    return JsonResponse({'status': 'success', 'userName': user.username}, status=201)

@require_GET
def get_dealerships(request, state=''):
    endpoint = 'fetchDealers' if not state or state.lower() == 'all' else f'fetchDealers/{state}'
    dealers = restapis.get_request(endpoint)
    if isinstance(dealers, dict) and dealers.get('error'):
        return JsonResponse({'status': 502, 'error': dealers['error'], 'dealers': []}, status=502)
    return JsonResponse({'status': 200, 'dealers': dealers})

@require_GET
def get_dealer_details(request, dealer_id):
    dealer = restapis.get_request(f'fetchDealer/{dealer_id}')
    if isinstance(dealer, dict) and dealer.get('error'):
        return JsonResponse({'status': 404, 'error': dealer['error'], 'dealer': []}, status=404)
    return JsonResponse({'status': 200, 'dealer': [dealer] if dealer else []})

@require_GET
def get_dealer_reviews(request, dealer_id):
    reviews = restapis.get_request(f'fetchReviews/dealer/{dealer_id}')
    if isinstance(reviews, dict) and reviews.get('error'):
        return JsonResponse({'status': 502, 'error': reviews['error'], 'reviews': []}, status=502)
    return JsonResponse({'status': 200, 'reviews': reviews})

@require_GET
def get_cars(request):
    rows = []
    for make in CarMake.objects.prefetch_related('models').all():
        for model in make.models.all():
            rows.append({'CarMake': make.name, 'CarModel': model.name, 'Year': model.year, 'Type': model.type})
    return JsonResponse({'status': 200, 'CarModels': rows})

@csrf_exempt
@require_POST
def add_review(request):
    data = _body(request)
    if not all(data.get(k) for k in ('name', 'dealership', 'review', 'purchase_date', 'car_make', 'car_model', 'car_year')):
        return JsonResponse({'status': 400, 'error': 'All review fields are required'}, status=400)
    sentiment = restapis.analyze_review_sentiments(data['review']).get('sentiment', 'neutral')
    data['sentiment'] = sentiment
    saved = restapis.post_review(data)
    if isinstance(saved, dict) and saved.get('error'):
        return JsonResponse({'status': 502, 'error': saved['error']}, status=502)
    return JsonResponse({'status': 200, 'review': saved, 'sentiment': sentiment})


@require_GET
def get_carmakes(request):
    makes = list(CarMake.objects.order_by('name').values('id', 'name', 'description'))
    return JsonResponse({'status': 200, 'CarMakes': makes})


@require_GET
def get_carmodels(request):
    models = list(
        CarModel.objects.select_related('make').order_by('make__name', 'name', 'year')
        .values('id', 'name', 'year', 'type', 'make__id', 'make__name')
    )
    return JsonResponse({'status': 200, 'CarModels': models})
