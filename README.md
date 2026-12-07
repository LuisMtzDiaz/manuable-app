# Manuable App

Aplicación web para la cotización de envíos y la
administración de leads.

## Tecnologías

- Angular 21
- TypeScript
- Angular Material
- SCSS
- Docker y Docker Compose

## Requisitos

- Git
- Docker
- Docker Compose

No es necesario instalar Node.js, npm ni Angular CLI
en el equipo local.

## Instalación y ejecución

### 1. Iniciar el backend

Antes de iniciar el frontend, es necesario tener
el backend en ejecución.

Seguir las instrucciones del siguiente repositorio:

https://github.com/LuisMtzDiaz/manuable-api

### 2. Clonar el repositorio

```bash
git clone https://github.com/LuisMtzDiaz/manuable-app.git
cd manuable-app
```

### 3. Construir e iniciar la aplicación

```bash
docker compose up --build -d
```

Este comando se encarga automáticamente de:

- Construir la imagen de Docker.
- Instalar las dependencias del proyecto.
- Iniciar el contenedor.
- Compilar e iniciar la aplicación Angular.

### 4. Acceder a la aplicación

Una vez iniciada la aplicación, ingresar desde
el navegador a:

http://localhost:4200



## Funcionalidades

### Cotizador público

- Captura de códigos postales de origen y destino.
- Captura del peso del paquete.
- Captura del correo electrónico.
- Visualización de opciones de envío.
- Visualización de precios y tiempos de entrega.
- Mensajes cuando no existen opciones disponibles.

### Panel administrativo

- Inicio y cierre de sesión.
- Consulta de leads registrados.
- Filtros por correo electrónico y estado.
- Indicadores de leads y cotizaciones.
- Historial de cotizaciones por cliente.
- Consulta de las opciones ofrecidas en cada cotización.

## Configuración de la API

La aplicación utiliza la siguiente URL base:

`http://localhost:8000/api/v1`

## Autenticación

Se utilizan access tokens JWT y refresh tokens para
administrar las sesiones.

Los guards restringen el acceso a rutas administrativas
y los interceptores administran el envío de tokens
y la renovación de sesiones.

## Pruebas automatizadas

Con el contenedor iniciado, ejecutar:

```bash
docker compose exec app npm test -- --watch=false
```

Este comando ejecuta las pruebas automatizadas sin
necesidad de instalar dependencias adicionales
en el equipo local.



## Detener la aplicación

```bash
docker compose down
```

## Repositorio backend

https://github.com/LuisMtzDiaz/manuable-api

La documentación de decisiones técnicas y entregas
se encuentra en el repositorio backend.