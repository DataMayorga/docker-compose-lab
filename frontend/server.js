const express = require('express');
const app = express();
const port = 4000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>Panel de Control - Docker Lab</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; background-color: #f4f6f9; }
                h1 { color: #2c3e50; }
                .container { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
                button { background: #2c3e50; color: white; padding: 12px 20px; border: none; border-radius: 4px; cursor: pointer; font-size: 14px; }
                button:hover { background: #1a252f; }
                ul { margin-top: 20px; padding-left: 20px; font-size: 16px; color: #34495e; }
                li { margin-bottom: 8px; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Visualizador de Datos - Especialización Analytics</h1>
                <p>Consumo de base de datos transaccional PostgreSQL mediante Microservicios.</p>
                <button onclick="consultarAPI()">Listar Usuarios del Sistema</button>
                <ul id="lista-usuarios"></ul>
            </div>

            <script>
                async function consultarAPI() {
                    try {
                        const res = await fetch('http://localhost:3000/users');
                        const datos = await res.json();
                        const lista = document.getElementById('lista-usuarios');
                        lista.innerHTML = '';
                        datos.forEach(user => {
                            const li = document.createElement('li');
                            li.innerHTML = '<strong>ID:</strong> ' + user[0] + ' | <strong>Nombre del Registro:</strong> ' + user[1];
                            lista.appendChild(li);
                        });
                    } catch (err) {
                        alert('Error de conexión con el backend central');
                    }
                }
            </script>
        </body>
        </html>
    `);
});

app.listen(port, () => {
    console.log(`Frontend corriendo en el puerto ${port}`);
});