FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN python manage.py collectstatic --noinput || true
EXPOSE 8000
CMD ["sh", "-c", "python manage.py makemigrations djangoapp --noinput && python manage.py migrate --noinput && gunicorn djangoproj.wsgi:application --bind 0.0.0.0:8000"]
