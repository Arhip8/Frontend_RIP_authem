import uuid
import json
from django.db import connection
from django.contrib.auth import authenticate
from drf_yasg import openapi
from drf_yasg.utils import swagger_auto_schema
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken

from app.permissions import *
from user.redis import get_redis_connection
from .serializers import *
from .utils import identity_user

@swagger_auto_schema(method='post', request_body=UserLoginSerializer)
@api_view(["POST"])
def login(request):
    serializer = UserLoginSerializer(data=request.data)

    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_401_UNAUTHORIZED)

    user = authenticate(**serializer.data)

    if user is None:
        return Response(status=status.HTTP_401_UNAUTHORIZED)

    refresh = RefreshToken.for_user(user)
    user_data = {
        'id': user.id,
        'username': user.username,
        'email': user.email,
        'is_superuser': user.is_superuser
    }

    redis_conn = get_redis_connection()
    redis_conn.set(f"useractiv_{user.id}", json.dumps(user_data))

    response = Response({
        "access": str(refresh.access_token),
        "refresh": str(refresh),
        "user": UserSerializer(user).data
    },
        status=status.HTTP_200_OK
    )

    return response


@swagger_auto_schema(method='post', request_body=UserRegisterSerializer)
@api_view(["POST"])
def register(request):
    serializer = UserRegisterSerializer(data=request.data)

    if not serializer.is_valid():
        return Response(status=status.HTTP_409_CONFLICT)

    user = serializer.save()

    refresh = RefreshToken.for_user(user)
    user_data = {
        'id': user.id,
        'username': user.username,
        'email': user.email,
        'is_superuser': user.is_superuser
    }

    redis_conn = get_redis_connection()
    redis_conn.set(f"useractiv_{user.id}", json.dumps(user_data))

    response = Response({
        "access": str(refresh.access_token),
        "refresh": str(refresh),
        "user": UserSerializer(user).data
    },
        status=status.HTTP_200_OK
    )

    return response


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def logout(request):
    user = identity_user(request)
    redis_conn = get_redis_connection()
    redis_conn.delete(f"useractiv_{user.id}")
    response = Response(status=status.HTTP_200_OK)
    return response


@swagger_auto_schema(method='PUT', request_body=UserProfileSerializer)
@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def update_user(request):
    user = identity_user(request)
    
    updates = []
    params = []
    
    if 'username' in request.data:
        updates.append("username = %s")
        params.append(request.data['username'])
    
    if 'email' in request.data:
        updates.append("email = %s")
        params.append(request.data['email'])
    
    if updates:
        params.append(user.id)
        query = f"UPDATE auth_user SET {', '.join(updates)} WHERE id = %s"
        
        with connection.cursor() as cursor:
            cursor.execute(query, params)
    
    password = request.data.get('password')
    if password is not None and password != "":
        user.set_password(password)
        user.save(update_fields=['password'])
        print(f"=== DEBUG: Password updated via ORM ===")
    
    user.refresh_from_db()
    serializer = UserSerializer(user)
    return Response(serializer.data)