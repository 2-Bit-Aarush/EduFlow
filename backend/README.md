# College Companion Backend

## Setup
1. Navigate to the `backend` folder:
   ```sh
   cd backend
   ```
2. Install dependencies (if not already done):
   ```sh
   npm install
   ```

## Running the Server
Start the server with:
```sh
node server.js
```
The server will run on `http://localhost:5000`.

## API Endpoints

### Authentication
- `POST /api/auth/register`
  - Body: `{ "email": "test@test.com", "password": "123", "branch": "CSE", "semester": 5 }`
- `POST /api/auth/login`
  - Body: `{ "email": "test@test.com", "password": "123" }`
  - Returns: `{ "token": "...", "user": { ... } }`

### Timetable (Authenticated)
- `GET /api/timetable?day=Monday`
  - Header: `Authorization: Bearer <TOKEN>`

### Notes (Authenticated)
- `POST /api/notes/upload`
  - Header: `Authorization: Bearer <TOKEN>`
  - Body (Multipart): `file`, `subject`, `topic`, `semester`
- `GET /api/notes`
  - Header: `Authorization: Bearer <TOKEN>`

## Database
The backend uses **SQLite**. A file named `college.db` will be created automatically in the `backend/` directory upon the first run.

## Uploads
Uploaded files are stored in the `backend/uploads` directory.
