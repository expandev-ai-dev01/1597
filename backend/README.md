# DataFlow Backend API

Backend REST API for DataFlow - Sistema simples e intuitivo para gerenciamento de registros.

## Technology Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: Microsoft SQL Server
- **Validation**: Zod

## Project Structure

```
src/
├── api/                    # API controllers
│   └── v1/                 # API version 1
│       ├── external/       # Public endpoints
│       └── internal/       # Authenticated endpoints
├── routes/                 # Route definitions
│   └── v1/                 # Version 1 routes
├── middleware/             # Express middleware
│   ├── crud/               # CRUD operations middleware
│   ├── error/              # Error handling
│   └── notFound/           # 404 handler
├── services/               # Business logic services
├── utils/                  # Utility functions
│   ├── database/           # Database utilities
│   └── zodValidation/      # Validation schemas
├── instances/              # Service instances
│   └── database/           # Database connection pool
├── config/                 # Configuration
└── server.ts               # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- SQL Server instance available
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` and configure:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your database credentials and settings

### Development

Run the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

### Build

Build for production:
```bash
npm run build
```

### Production

Start the production server:
```bash
npm start
```

## API Endpoints

### Health Check
- `GET /health` - Server health status

### API Versioning

All API endpoints are versioned:
- Base URL: `/api/v1`
- External (public): `/api/v1/external/...`
- Internal (authenticated): `/api/v1/internal/...`

## Environment Variables

| Variable | Description | Default |
|----------|-------------|----------|
| NODE_ENV | Environment mode | development |
| PORT | Server port | 3000 |
| API_VERSION | API version | v1 |
| DB_SERVER | Database server | localhost |
| DB_PORT | Database port | 1433 |
| DB_USER | Database user | sa |
| DB_PASSWORD | Database password | - |
| DB_NAME | Database name | dataflow |
| DB_ENCRYPT | Enable encryption | true |
| CORS_ORIGINS | Allowed CORS origins | - |
| BCRYPT_ROUNDS | Bcrypt hash rounds | 10 |
| CACHE_TTL | Cache TTL in seconds | 3600 |

## Features

This backend foundation supports the following features:

1. **Cadastro de Registros** - Record creation
2. **Visualização de Registros** - Record viewing
3. **Edição de Registros** - Record editing
4. **Exclusão de Registros** - Record deletion
5. **Pesquisa Avançada** - Advanced search
6. **Exportação de Dados** - Data export
7. **Controle de Acesso** - Access control

## Architecture Patterns

- **Multi-tenancy**: Account-based data isolation
- **Soft Delete**: Logical deletion with audit trails
- **Transaction Control**: ACID compliance for data operations
- **Error Handling**: Comprehensive error handling and logging
- **Validation**: Request validation with Zod schemas
- **Security**: Helmet, CORS, and authentication middleware

## Contributing

Feature implementations should follow the established patterns:
- Place controllers in `src/api/v1/internal/[feature]/`
- Create services in `src/services/[feature]/`
- Add routes to `src/routes/v1/internalRoutes.ts`
- Follow TypeScript and ESLint standards

## License

ISC