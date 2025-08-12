A RESTful API built with NestJS for managing construction projects, bids, and milestones. The system supports different user roles (Homeowner, Contractor, Project Manager) and includes authentication using JWT.

## Features

- User authentication and authorization with JWT
- Role-based access control (Homeowner, Contractor, Project Manager)
- Project management
- Bid submission and management
- Milestone tracking
- API documentation with Swagger
- PostgreSQL database with Prisma ORM

## Tech Stack

- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT with Passport
- **API Documentation**: Swagger/OpenAPI
- **Validation**: class-validator & class-transformer
- **Password Hashing**: Argon2

## Prerequisites

- Node.js (v20 or later)
- Docker and Docker Compose
- PostgreSQL (if running locally without Docker)
- npm package manager

## Project Setup

1. Install dependencies:

```bash
$ npm install
```

2. Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://postgres:00000@localhost:5432/task-test?schema=public"
JWT_SECRET="your-secret-key"
```

3. Generate Prisma client:

```bash
$ npx prisma generate
```

4. Run database migrations:

```bash
$ npx prisma migrate dev
```

## Running the Application

### Using Docker (Recommended)

1. Build and start the containers:

```bash
$ docker-compose up -d
```

The API will be available at http://localhost:5000, and the Swagger documentation at http://localhost:5000/api/docs.

### Local Development

1. Start PostgreSQL:

```bash
$ docker-compose up -d postgres
```

2. Run the application:

```bash
# development mode
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## API Endpoints

- **Auth**
  - POST `/auth/login` - User login
  - POST `/auth/register` - User registration

- **Projects**
  - POST `/projects` - Create a new project
  - GET `/projects/:id` - Get project details
  - GET `/projects` - Get all projects for homeowner (JWT)

- **Bids**
  - POST `/bid` - Submit a new bid
  - GET `/bid/:id` - Get bid details

- **Milestones**
  - POST `/milestone` - Create a new milestone
  - GET `/milestone` - List all milestones for project

## Project Structure

```
src/
├── auth/           # Authentication & authorization
├── bid/            # Bid management
├── config/         # Configuration
├── milestone/      # Milestone management
├── prisma/         # Prisma service and configuration
├── projects/       # Project management
└── users/          # User management
```

## Testing

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Database Management

- Generate a new migration:

```bash
$ npx prisma migrate dev --name <migration-name>
```

- Apply migrations:

```bash
$ npx prisma migrate deploy
```

- Reset database:

```bash
$ npx prisma migrate reset
```

#

## Docker Support

The project includes Docker support for both development and production environments:

### Docker Compose Configuration

```yaml
version: '3.8'
services:
  api:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - '5000:5000'
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://postgres:00000@localhost:5432/task-test?schema=public
    depends_on:
      - postgres

  postgres:
    image: postgres:16-alpine
    ports:
      - '5432:5432'
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=00000
      - POSTGRES_DB=task_test
    volumes:
      - postgres_data:/var/lib/postgresql/data
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
