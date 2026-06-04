import requests
import time

# Apuntamos directamente al alias del servicio "api" en el puerto 3000
url = "http://api:3000/users"
print("Cliente iniciado...")
time.sleep(5)  # Retraso controlado de simulación requerido por la guía

try:
    response = requests.get(url)
    print("Respuesta de la API recibida con éxito:")
    print(response.json())
except Exception as e:
    print("Error al conectar con la API:", e)