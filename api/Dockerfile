FROM python:3.10-slim

WORKDIR /app

# Instalar dependencias aprovechando la caché de capas de Docker
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Inyectar el script de ejecución
COPY api.py .

# Exponer el puerto de Flask hacia la red interna de la orquestación
EXPOSE 3000

CMD ["python", "api.py"]