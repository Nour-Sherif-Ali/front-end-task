# API Configuration

This Angular application is designed to connect to a backend REST API. Before running the application, you need to configure the API endpoint.

## Configuration Steps

1. Open `src/environments/environment.ts`
2. Update the `apiBaseUrl` with your actual API endpoint:

```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'https://your-api-domain.com'  // Replace with your API URL
};
```

3. For production builds, also update `src/environments/environment.prod.ts`

## Expected API Endpoints

The application expects the following REST endpoints to be available:

### Users
- `GET /api/Users` - Get all users
- `POST /api/Users` - Create user
- `GET /api/Users/{id}` - Get user by ID
- `PUT /api/Users/{id}` - Update user
- `DELETE /api/Users/{id}` - Delete user

### Products
- `GET /api/Products` - Get all products
- `POST /api/Products` - Create product
- `GET /api/Products/{id}` - Get product by ID
- `PUT /api/Products/{id}` - Update product
- `DELETE /api/Products/{id}` - Delete product

## Authentication

The application uses a mock authentication system that:
- Fetches users from the `/api/Users` endpoint
- Matches email/password credentials
- Stores authentication token in localStorage
- Protects routes using Angular route guards

## Running the Application

```bash
npm install
npm start
```

The application will be available at `http://localhost:4200`

## Default Route

The application starts at the login page. After successful authentication, users are redirected to the products page.
