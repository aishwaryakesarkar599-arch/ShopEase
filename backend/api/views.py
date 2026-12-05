from django.http import JsonResponse
from .models import Order
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
import json



def home_api(request):
    return JsonResponse({
        "message": "Welcome to ShopEase API!",
        "status": "success"
    })

@csrf_exempt
def register_api(request):
    if request.method == "POST":
        data = json.loads(request.body)

        username = data.get("username")
        email = data.get("email")
        password = data.get("password")

        if not username or not email or not password:
            return JsonResponse({
                "message": "All fields are required"
            }, status=400)

        if User.objects.filter(username=username).exists():
            return JsonResponse({
                "message": "Username already exists"
            }, status=400)

        if User.objects.filter(email=email).exists():
            return JsonResponse({
                "message": "Email already exists"
            }, status=400)

        user = User.objects.create_user(
            username=username,
            email=email,
            password=password
        )

        return JsonResponse({
            "message": "Registration successful!",
            "username": user.username
        }, status=201)

    return JsonResponse({
        "message": "Only POST requests are allowed"
    }, status=405)

@csrf_exempt
def login_api(request):
    if request.method == "POST":
        data = json.loads(request.body)

        email = data.get("email")
        password = data.get("password")

        try:
            user_obj = User.objects.get(email=email)

            user = authenticate(
                username=user_obj.username,
                password=password
            )

            if user is not None:
                refresh = RefreshToken.for_user(user)
                return JsonResponse({
                    "message": "Login successful!",
                    "username": user.username,
                    "access_token": str(refresh.access_token),
                    "refresh_token": str(refresh)
                }, status=200)

            return JsonResponse({
                "message": "Invalid password"
            }, status=401)

        except User.DoesNotExist:
            return JsonResponse({
                "message": "Email not found"
            }, status=404)

    return JsonResponse({
        "message": "Only POST requests are allowed"
    }, status=405)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile_api(request):
    return Response({
        "message": "Profile accessed successfully!",
        "username": request.user.username,
        "email": request.user.email
    })

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_order_api(request):
    data = request.data

    customer_name = data.get("customer_name")
    email = data.get("email")
    address = data.get("address")
    total_amount = data.get("total_amount")
    items = data.get("items")

    if not customer_name or not email or not address or total_amount is None or not items:
        return Response({
            "message": "All order fields are required"
        }, status=400)

    order = Order.objects.create(
        user=request.user,
        customer_name=customer_name,
        email=email,
        address=address,
        total_amount=total_amount,
        items=items
    )

    return Response({
        "message": "Order placed successfully!",
        "order_id": order.id
    }, status=201)