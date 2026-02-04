Mini Trello - Task Management System (Kanban)

Mini Trello adalah aplikasi Task Management berbasis Kanban (mirip Trello).
Aplikasi ini memungkinkan user mengelola project menggunakan Board, List (Column),
dan Card (Task) dengan fitur Drag & Drop.

--------------------------------------------------

TECH STACK

Backend:
- ASP.NET Core 8 (Web API)
- Entity Framework Core
- PostgreSQL
- JWT Authentication
- RESTful API

Frontend:
- React + Vite
- React Router
- Axios
- @hello-pangea/dnd (Drag & Drop)

--------------------------------------------------

FEATURES

- User Registration & Login (JWT Authentication)
- Create & View Boards
- Create Lists (Kanban Columns)
- Create Cards (Task Items)
- Drag & Drop Cards between Lists
- Card ordering using Position
- Authorization (Board Owner only)
- PostgreSQL database persistence

--------------------------------------------------

PROJECT STRUCTURE

mini-trello/
|-- client/                   (Frontend - React + Vite)
|   |-- src/
|   |-- index.html
|   |-- package.json
|   |-- package-lock.json
|   |-- vite.config.js
|
|-- TaskManagement.API/       (Backend - ASP.NET Core)
|   |-- Controllers/
|   |-- Data/
|   |-- Domain/
|   |-- DTOs/
|   |-- Migrations/
|   |-- Program.cs
|   |-- appsettings.json
|   |-- TaskManagement.API.csproj
|
|-- TaskManagement.sln
|-- README.txt

--------------------------------------------------

HOW TO RUN LOCALLY

BACKEND (ASP.NET Core API)

1. Masuk ke folder backend:
   cd TaskManagement.API

2. Restore dependency:
   dotnet restore

3. Update database (migration):
   dotnet ef database update

4. Jalankan API:
   dotnet run

API berjalan di:
http://localhost:5140

Swagger UI:
http://localhost:5140/swagger

--------------------------------------------------

FRONTEND (REACT)

1. Masuk ke folder frontend:
   cd client

2. Install dependency:
   npm install

3. Jalankan aplikasi:
   npm run dev

Frontend berjalan di:
http://localhost:5173

--------------------------------------------------

AUTHENTICATION FLOW

1. User melakukan Register atau Login
2. Backend mengembalikan JWT Token
3. Token disimpan di localStorage
4. Request ke endpoint protected menggunakan header:
   Authorization: Bearer <token>

--------------------------------------------------

DRAG & DROP IMPLEMENTATION

- Menggunakan library @hello-pangea/dnd
- Card dapat dipindahkan antar List
- Card dapat diurutkan dalam List yang sama
- Saat Card di-drop:
  - Frontend memanggil endpoint:
    PUT /api/Cards/{cardId}/move
  - Backend menyimpan targetListId dan newPosition

--------------------------------------------------

PROJECT PURPOSE

Project ini dibuat untuk:
- Pembelajaran pengembangan aplikasi fullstack
- Implementasi REST API dan JWT Authentication
- Penerapan Kanban UI dengan Drag & Drop
- Portfolio untuk posisi:
  - Application Developer (.NET)
  - Backend Engineer
  - Fullstack Developer

--------------------------------------------------

FUTURE IMPROVEMENTS

- Multi-user collaboration
- Real-time update (SignalR)
- Activity log
- Role & permission system
- Deployment ke cloud

--------------------------------------------------

LICENSE

Project ini dibuat untuk keperluan pembelajaran dan portfolio.
