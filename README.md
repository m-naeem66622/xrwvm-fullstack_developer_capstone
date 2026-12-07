# fullstack_developer_capstone

## Project Name
**fullstack_developer_capstone**

# Cars Dealership Evaluation Platform

A full-stack dealership discovery and customer review application built for the IBM Full-Stack Developer Capstone.

## Stack
- React frontend with responsive dealership, login, registration, dealer detail, and review submission pages
- Django authentication, REST proxy views, car make/model catalogue, and administration
- Express + MongoDB dealership and review API
- Flask/NLTK VADER sentiment analysis microservice
- Docker Compose local orchestration and GitHub Actions CI

## Local development
Requirements: Python 3.11+, Node.js 18+, npm, MongoDB 6+ (or Docker Compose).

```bash
cd server/database
npm install
# Start MongoDB separately, then:
MONGO_URL=mongodb://127.0.0.1:27017/dealershipsDB npm start
```

In another terminal:
```bash
cd server
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py makemigrations djangoapp
python manage.py migrate
python manage.py shell -c "from djangoapp.populate import initiate; initiate()"
python manage.py createsuperuser
python manage.py runserver 0.0.0.0:8000
```

Frontend development:
```bash
cd server/frontend
npm ci
npm start
```
The React dev server should proxy `/djangoapp` and static requests to Django. For integrated local testing use the Django-served pages at `http://127.0.0.1:8000/`; build output is available with `npm run build`.

## Docker
From `server/`:
```bash
docker compose up --build
```

## Important
Use real credentials only in environment variables or platform secrets. Do not commit cloud API keys, passwords, or production secrets. IBM Cloud Code Engine and Kubernetes deployment must be completed in the Skills Network lab or a separately configured IBM Cloud account. Screenshots and grading evidence must be genuine captures from the running application.
