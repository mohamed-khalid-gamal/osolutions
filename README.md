# Task API (Express + MongoDB)

A small, secure REST API for managing tasks and categories.

- Node.js + Express 5
- MongoDB + Mongoose
- Security middleware: helmet, express-mongo-sanitize, xss-clean, hpp

## Requirements
- Node.js 18+
- MongoDB Community Server running locally

## Setup
1. Install dependencies
   - cmd.exe
     - npm install
2. Start MongoDB
   - Default URI used by the app: mongodb://localhost:27017/task_api
3. Run the server
   - cmd.exe
     - node index.js
4. Verify
   - curl http://localhost:3000/
   - Response: {"ok":true,"msg":"Task API running"}

Notes
- Port and Mongo URI are currently hard-coded in index.js (PORT=3000, MONGO_URI=mongodb://localhost:27017/task_api). Change them there if needed.

## Database schema

Category (Models/Category.js)
- name: String, required
- color: String, default "#cccccc"
- timestamps: createdAt, updatedAt

Task (Models/Task.js)
- title: String, required
- description: String, default ""
- category: ObjectId ref Category, required
- priority: String enum [low, medium, high], default medium
- completed: Boolean, default false
- timestamps: createdAt, updatedAt
- virtuals
  - image_url: string (Picsum placeholder based on _id)

## API

Base URL: http://localhost:3000


Categories
- GET /categories
  - 200: Array<Category>
- POST /categories
  - Body: { name: string, color?: string }
  - Note: The current route saves the document but does not send a response yet. Consider adding `res.status(201).json(c)` in routes/categories.js after save.

Tasks
- GET /tasks
  - 200: Array<Task> (category populated, virtuals included)
- GET /tasks/:id
  - 200: Task (category populated)
  - 400: { error: "invalid id" }
  - 404: { error: "task not found" }
- POST /tasks
  - Body: { title: string, category: ObjectId, description?: string, priority?: "low"|"medium"|"high" }
  - 400: { error: "title is required" } | { error: "category is required" } | { error: "priority must be one of: low, medium, high" } | { error: "category not found" }
  - 201: Task (category populated)
- PATCH /tasks/:id/toggle
  - 200: Task (completed toggled)
  - 404: { error: "task not found" }

## Example calls (Windows cmd.exe)

Create a category
- curl -X POST http://localhost:3000/categories -H "Content-Type: application/json" -d "{^"name^":^"Work^",^"color^":^"#2196f3^"}"

List categories
- curl http://localhost:3000/categories

Create a task (replace <CATEGORY_ID> with an ObjectId from the previous step)
- curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d "{^"title^":^"Write report^",^"description^":^"Q3 draft^",^"category^":^"<CATEGORY_ID>^",^"priority^":^"high^"}"

List tasks
- curl http://localhost:3000/tasks

Get a task by id
- curl http://localhost:3000/tasks/<TASK_ID>

Toggle completion
- curl -X PATCH http://localhost:3000/tasks/<TASK_ID>/toggle



