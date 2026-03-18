# KanbanPro - Sprint 2

## Descripción
En este sprint se implementa la arquitectura de datos del proyecto KanbanPro utilizando PostgreSQL y Sequelize como ORM.

El objetivo es modelar la estructura de la aplicación y validar su funcionamiento mediante scripts independientes.

## Tecnologías utilizadas
- Node.js
- PostgreSQL
- Sequelize
- dotenv

## Estructura del proyecto

- config/database.js → conexión a la base de datos
- models/ → definición de modelos y relaciones
- seed.js → creación y carga de datos iniciales
- test-crud.js → pruebas de operaciones CRUD

## Modelos implementados

- Usuario
- Tablero
- Lista
- Tarjeta

## Relaciones

- Usuario → tiene muchos Tableros
- Tablero → tiene muchas Listas
- Lista → tiene muchas Tarjetas

## Scripts disponibles

### Poblar base de datos
```bash
npm run seed