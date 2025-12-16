import segno
import base64
from io import BytesIO
from app.models import ContainerTransportation
from container.models import Container

def generate_transportation_qr(transportation, time): #containers, time):
    # Формируем информацию для QR-кода
    info = f"Заказ №{transportation.id}\n\n"

    completed_at_str = time.strftime('%Y-%m-%d %H:%M:%S')
    containers_info = get_containers_by_transportation(transportation.id)
    for container in containers_info:
        info += f'Контейнер ID: {container.get("id")}\n'
        info += f'Название: {container.get("name")}\n'
        info += f'Вес: {container.get("weight")}\n'
        info += f'Количество: {container.get("count")}\n\n'
    info += f'Oбщий вес: {transportation.full_weight}'
    info += f"Дата и время заказа: {completed_at_str}"

    # Генерация QR-кода


    qr = segno.make(info)
    buffer = BytesIO()
    qr.save(buffer, kind='png')
    buffer.seek(0)

    # Конвертация изображения в base64
    qr_image_base64 = base64.b64encode(buffer.read()).decode('utf-8')

    return qr_image_base64

def get_containers_by_transportation(transportation_id):
    existing_items = ContainerTransportation.objects.filter(
        transportation=transportation_id
    ).select_related('container')
    orders = []
    for item in existing_items:
        container_info = {
            'id': item.container.id,
            'name': item.container.name,
            'weight': item.container.weight,
            'count': item.count
        }
        orders.append(container_info)

    return orders