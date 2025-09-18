# Assignment 13 - Database Task

This project is a simple REST API using Express.js and Mongoose.

## Features
- Express server with nodemon for dev
- MongoDB connection with mongoose
- Schema: Post { title: String, content: String }
- CRUD Endpoints:
  - GET /getPosts → fetch all posts
  - POST /addPosts → create new post
  - DELETE /delPosts/:id → delete post by id
  - PATCH /post/:id → update post by id

## Setup
```bash
npm install
cp .env.example .env   # fill MongoDB URI
npm run dev
```

## Environment (.env)
```
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/postsdb
```
