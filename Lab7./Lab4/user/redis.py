import redis as redis_lib  # переименуйте чтобы избежать конфликта с именем модуля
from django.conf import settings

_session_storage = None  # используйте префикс _ для "приватной" переменной

def get_redis_connection():
    global _session_storage
    if _session_storage is None:
        _session_storage = redis_lib.StrictRedis(
            host=settings.REDIS_HOST, 
            port=settings.REDIS_PORT
        )
    return _session_storage