# 🧑‍💻 API de Experiencias Profesionales

Este proyecto es una API RESTful desarrollada con **Node.js**, **Express.js** y **MongoDB Atlas**, que permite gestionar experiencias laborales para una hoja de vida digital. Fue probada con **Postman** y cumple con los requisitos académicos de CRUD completo.

---

## 🚀 Tecnologías utilizadas

- Node.js
- Express.js
- MongoDB Atlas (NoSQL)
- Mongoose
- Postman

---

## 📦 Funcionalidades (CRUD)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/api/experiences` | Crea una nueva experiencia |
| `GET` | `/api/experiences` | Lista todas las experiencias |
| `GET` | `/api/experiences/:id` | Consulta una experiencia por ID |
| `PUT` | `/api/experiences/:id` | Actualiza una experiencia existente |
| `DELETE` | `/api/experiences/:id` | Elimina una experiencia por ID |

---

## 🛠️ Instalación y ejecución

1. Clonar el repositorio  
   ```bash
   git clone https://github.com/tu-usuario/nombre-del-repositorio.git


## 🧪 Pruebas con Postman

- Se realizaron pruebas exitosas de todos los endpoints
- Se valido la creacion, consulta, edicion y eleiminacion de experiencias 
- Se verifico la conexion con MongoDB Atlas y el guardao automatico de timestamps ( createdAt, updatedAt)


## 📁 Estructura del proyecto

proyecto-APPI-Hoja-de-Vida
├── models
│   └── experience.model.js
├── routes
│   └── experience.routes.js
├── server.js
├── .env
├── package.json
└── README.md

## ✨ Autor

cHristian Angelone Hernández
Estudiante de Ingeniería de Software 5to Semestre
Universidad de Cartagena 
