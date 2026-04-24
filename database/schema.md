# Database Structure
This project uses MongoDB (NoSQL) for the main database.
Below are the main collections and schemas used.

## Users Collection
- `_id`: ObjectId
- `name`: String
- `email`: String (Unique)
- `passwordHash`: String
- `role`: String (enum: 'student', 'admin')
- `xp`: Number
- `streak`: Number
- `lastLogin`: Date
- `createdAt`, `updatedAt`: Date

## Notes Collection
- `_id`: ObjectId
- `userId`: ObjectId (Ref: Users)
- `title`: String
- `originalText`: String
- `summary`: String
- `topics`: Array of Strings
- `createdAt`, `updatedAt`: Date

## Quizzes Collection
- `_id`: ObjectId
- `userId`: ObjectId (Ref: Users)
- `title`: String
- `topic`: String
- `difficulty`: String (enum: 'Easy', 'Medium', 'Hard')
- `questions`: Array of Objects
  - `question`: String
  - `options`: Array of Strings
  - `correctAnswer`: Number (Index)
  - `explanation`: String
- `score`: Number
- `createdAt`, `updatedAt`: Date

## Progress Collection
- `_id`: ObjectId
- `userId`: ObjectId (Ref: Users)
- `topic`: String
- `masteryLevel`: Number (0-100)
- `quizzesTaken`: Number
- `lastStudied`: Date
- `createdAt`, `updatedAt`: Date

To run the database locally:
1. Make sure MongoDB Community Server is installed and running.
2. The backend will automatically connect and create collections as documents are inserted.
