## Node.js Native HTTP Server (No Dependencies)

Just playing a bit with a Node.js server without frameworks or dependencies.

This is a small REST-style API built using only Node.js core modules (`http`, `crypto`, `stream/consumers`).

## Features
- GET `/` -> Hello World
- GET `/users` -> Returns a paginated list of users (offset + limit)
- POST `/users` -> Creates a new user with a UUID
- GET `/health` -> Returns server status + uptime
- Handles invalid JSON with proper 400 Bad Request

## Run locally

Install (no dependencies, but scripts are handy):
```bash
npm install
```

Start the server:

```bash
npm run dev
```

Server will run on:
[http://localhost:3000](http://localhost:3000)

## Endpoints

GET /

```bash
curl http://localhost:3000/
```

GET /users (pagination)

```bash
curl "http://localhost:3000/users?offset=0&limit=2"
```

POST /users

```bash
curl -X POST "http://localhost:3000/users" \
  -H "Content-Type: application/json" \
  -d '{"name":"Joaquin"}'
```

GET /health

```bash
curl http://localhost:3000/health
```

## Notes

This project stores users in memory (no database). It’s meant for learning and practicing HTTP fundamentals without Express.

---

## Servidor HTTP Nativo en Node.js (Sin Dependencias)

Estaba jugando un poco con un servidor en Node.js sin frameworks ni dependencias.

Es una mini API estilo REST construida usando únicamente módulos nativos de Node.js (`http`, `crypto`, `stream/consumers`).

## Funcionalidades

* GET `/` -> Hello World
* GET `/users` -> Lista usuarios con paginación (offset + limit)
* POST `/users` -> Crea un usuario con UUID
* GET `/health` -> Devuelve estado del servidor + uptime
* Maneja JSON inválido con error 400 Bad Request

## Ejecutar localmente

Instalar:

```bash
npm install
```

Levantar el servidor:

```bash
npm run dev
```

El servidor corre en:
[http://localhost:3000](http://localhost:3000)

## Endpoints

GET /

```bash
curl http://localhost:3000/
```

GET /users (paginación)

```bash
curl "http://localhost:3000/users?offset=0&limit=2"
```

POST /users

```bash
curl -X POST "http://localhost:3000/users" \
  -H "Content-Type: application/json" \
  -d '{"name":"Joaquin"}'
```

GET /health

```bash
curl http://localhost:3000/health
```

## Notas

Los usuarios se guardan en memoria (no hay base de datos). Es un proyecto pensado para practicar fundamentos de HTTP sin usar Express.


