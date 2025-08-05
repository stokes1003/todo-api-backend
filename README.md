# Todo API Backend

Express.js REST API backend for the Todo List application with PostgreSQL database using Prisma Cloud and Accelerate.

## 🚀 Features

- **RESTful API**: Full CRUD operations for tasks
- **Database**: PostgreSQL with Prisma Cloud
- **Accelerate**: Connection pooling and performance optimization
- **Validation**: Server-side input validation
- **Security**: Helmet, CORS, and proper error handling
- **TypeScript**: Full type safety
- **Logging**: Morgan HTTP request logging

## 🛠️ Tech Stack

- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL (Prisma Cloud)
- **ORM**: Prisma with Accelerate
- **Validation**: Custom middleware
- **Security**: Helmet, CORS

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Prisma Cloud account

## 🗄️ Database Setup

### 1. Prisma Cloud Setup

1. **Create a Prisma Cloud account** at [cloud.prisma.io](https://cloud.prisma.io)
2. **Create a new project** in Prisma Cloud
3. **Set up a database** (PostgreSQL recommended)
4. **Get your connection strings**:
   - `DATABASE_URL` (starts with `prisma+postgres://`)
   - `PRISMA_ACCELERATE_URL` (optional, for connection pooling)

### 2. Environment Configuration

Create a `.env` file in the root directory:

```env
# Database (from Prisma Cloud)
DATABASE_URL="prisma+postgres://accelerate.prisma-data.net/?api_key=your_api_key"

# Server
PORT=3001
NODE_ENV=development

# CORS
FRONTEND_URL=http://localhost:3000
```

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/todo-api-backend.git
cd todo-api-backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Database Initialization

Generate Prisma client with Accelerate and push schema to database:

```bash
# Generate Prisma client with Accelerate
npx prisma generate --accelerate

# Push schema to database
npx prisma db push
```

### 4. Start Development Server

```bash
npm run dev
```

The API will be available at `http://localhost:3001`

## 📚 API Endpoints

### Tasks

| Method | Endpoint                | Description            |
| ------ | ----------------------- | ---------------------- |
| GET    | `/api/tasks`            | Get all tasks          |
| POST   | `/api/tasks`            | Create a new task      |
| PUT    | `/api/tasks/:id`        | Update a task          |
| DELETE | `/api/tasks/:id`        | Delete a task          |
| PATCH  | `/api/tasks/:id/toggle` | Toggle task completion |

### Health Check

| Method | Endpoint  | Description          |
| ------ | --------- | -------------------- |
| GET    | `/health` | Server health status |

## 📝 API Examples

### Create Task

```bash
curl -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "color": "blue"
  }'
```

### Get All Tasks

```bash
curl http://localhost:3001/api/tasks
```

### Update Task

```bash
curl -X PUT http://localhost:3001/api/tasks/task_id \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries and milk",
    "color": "green"
  }'
```

### Toggle Task Completion

```bash
curl -X PATCH http://localhost:3001/api/tasks/task_id/toggle
```

### Delete Task

```bash
curl -X DELETE http://localhost:3001/api/tasks/task_id
```

## 🗂️ Project Structure

```
src/
├── index.ts              # Main server file
├── lib/
│   └── prisma.ts         # Prisma client with Accelerate
├── routes/
│   └── tasks.ts          # Task routes
├── middleware/
│   └── validation.ts     # Input validation
└── utils/                # Utility functions
prisma/
└── schema.prisma         # Database schema
```

## 🛠️ Development Scripts

| Script                | Description                              |
| --------------------- | ---------------------------------------- |
| `npm run dev`         | Start development server with hot reload |
| `npm run build`       | Build for production                     |
| `npm run start`       | Start production server                  |
| `npm run lint`        | Run ESLint                               |
| `npm run db:generate` | Generate Prisma client                   |
| `npm run db:push`     | Push schema to database                  |
| `npm run db:migrate`  | Run database migrations                  |
| `npm run db:studio`   | Open Prisma Studio                       |
| `npm run db:reset`    | Reset database                           |

## 🔧 Configuration

### Environment Variables

| Variable       | Description                    | Default               |
| -------------- | ------------------------------ | --------------------- |
| `DATABASE_URL` | Prisma Cloud connection string | Required              |
| `PORT`         | Server port                    | 3001                  |
| `NODE_ENV`     | Environment                    | development           |
| `FRONTEND_URL` | Frontend URL for CORS          | http://localhost:3000 |

### Database Schema

```sql
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  color VARCHAR(50) NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP
);
```

## 🔒 Security Features

- **CORS**: Configured for frontend origin
- **Helmet**: Security headers
- **Input Validation**: Server-side validation
- **SQL Injection Protection**: Prisma ORM
- **Error Sanitization**: Hide sensitive info in production
- **Prisma Accelerate**: Connection pooling and security

## 🧪 Testing

### Manual Testing with curl

Test the health endpoint:

```bash
curl http://localhost:3001/health
```

Expected response:

```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🚀 Deployment

### Production Build

1. **Build the application:**

```bash
npm run build
```

2. **Set production environment variables:**

```env
NODE_ENV=production
DATABASE_URL="prisma+postgres://accelerate.prisma-data.net/?api_key=your_production_api_key"
```

3. **Start the server:**

```bash
npm start
```

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3001

CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Links

- [Frontend Repository](https://github.com/yourusername/todo-frontend)
- [API Documentation](https://github.com/yourusername/todo-api-backend/wiki)
- [Prisma Cloud Documentation](https://www.prisma.io/docs/cloud)
- [Prisma Accelerate Documentation](https://www.prisma.io/docs/accelerate)
- [Express.js Documentation](https://expressjs.com/)
