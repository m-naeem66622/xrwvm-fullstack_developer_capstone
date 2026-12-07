import os
import requests
from urllib.parse import quote
from dotenv import load_dotenv

load_dotenv()
backend_url = os.getenv('backend_url', 'http://localhost:3030').rstrip('/')
sentiment_analyzer_url = os.getenv('sentiment_analyzer_url', 'http://localhost:5050').rstrip('/')

def get_request(endpoint, **kwargs):
    try:
        response = requests.get(f"{backend_url}/{endpoint.lstrip('/')}", params=kwargs or None, timeout=12)
        response.raise_for_status()
        return response.json()
    except requests.RequestException as exc:
        return {'error': str(exc)}

def analyze_review_sentiments(text):
    try:
        response = requests.get(f"{sentiment_analyzer_url}/analyze/{quote(str(text), safe='')}", timeout=8)
        response.raise_for_status()
        return response.json()
    except requests.RequestException:
        return {'sentiment': 'neutral'}

def post_review(data_dict):
    try:
        response = requests.post(f"{backend_url}/insert_review", json=data_dict, timeout=12)
        response.raise_for_status()
        return response.json()
    except requests.RequestException as exc:
        return {'error': str(exc)}
