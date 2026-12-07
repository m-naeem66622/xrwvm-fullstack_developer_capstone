from django.contrib import admin
from django.urls import path, include
from django.views.generic import TemplateView
from django.conf.urls.static import static
from django.conf import settings

react_app = TemplateView.as_view(template_name='index.html')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('djangoapp/', include('djangoapp.urls')),

    # Static informational pages remain Django templates.
    path('about/', TemplateView.as_view(template_name='About.html')),
    path('contact/', TemplateView.as_view(template_name='Contact.html')),

    # React single-page application routes.
    path('', react_app, name='react_home'),
    path('dealers', react_app, name='react_dealers'),
    path('dealers/', react_app),
    path('login', react_app, name='react_login'),
    path('login/', react_app),
    path('register', react_app, name='react_register'),
    path('register/', react_app),
    path('dealer/<int:dealer_id>', react_app, name='react_dealer_detail'),
    path('dealer/<int:dealer_id>/', react_app),
    path('postreview/<int:dealer_id>', react_app, name='react_post_review'),
    path('postreview/<int:dealer_id>/', react_app),
] + static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
