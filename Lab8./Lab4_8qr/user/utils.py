import json

# from user.redis import session_storage
from user.redis import get_redis_connection
from django.contrib.auth.models import User
from rest_framework_simplejwt.tokens import AccessToken


def identity_user(request):
    print("=== DEBUG identity_user START ===")
    auth_header = request.headers.get('Authorization', '')
    print(f"=== DEBUG: auth_header = {auth_header} ===")

    if not auth_header.startswith('Bearer'):
        print("=== DEBUG: Authorization header doesn't start with Bearer ===")
        return None

    token_str = auth_header.split(" ")[1]
    print(f"=== DEBUG: token_str = {token_str} ===")

    try:
        access_token = AccessToken(token_str)
        user_id = access_token['user_id']
        print(f"=== DEBUG: user_id from token = {user_id} ===")
        
        # Получаем соединение с Redis через функцию
        redis_conn = get_redis_connection()
        print(f"=== DEBUG: redis_conn = {redis_conn} ===")
        
        redis_key = f"useractiv_{user_id}"
        print(f"=== DEBUG: looking for key = {redis_key} ===")
        
        user_data = redis_conn.get(redis_key)
        print(f"=== DEBUG: user_data from Redis = {user_data} ===")
        
        if user_data:
            user_dict = json.loads(user_data)
            print(f"=== DEBUG: user_dict = {user_dict} ===")
            
            # Создаем пользователя
            user = User(**user_dict)
            print(f"=== DEBUG: created user = {user}, id = {user.id} ===")
            return user
        else:
            print("=== DEBUG: No user data in Redis ===")
            return None
    except Exception as e:
        print(f"=== DEBUG: Exception in identity_user = {e} ===")
        import traceback
        print(f"=== DEBUG: Traceback = {traceback.format_exc()} ===")
        return None

    print("=== DEBUG identity_user END ===")