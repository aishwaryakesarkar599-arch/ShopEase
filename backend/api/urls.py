from django.urls import path
from .views import home_api, register_api,  login_api, profile_api, create_order_api

urlpatterns = [
    path('', home_api, name='home_api'),
    path('register/', register_api, name='register_api'),
    path('login/', login_api, name='login_api'),
    path('profile/', profile_api, name='profile_api'),
    path('orders/', create_order_api, name='create_order_api'),
]