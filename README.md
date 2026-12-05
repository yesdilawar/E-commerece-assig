# E-commerce User API

Node.js/Express API with PostgreSQL and a real integration test for `POST /users`.

## Run locally

1. Start PostgreSQL and create an `ecommerce` database.
2. Configure the `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, and `PGPASSWORD` environment variables if needed.
3. Install dependencies: `npm install`
4. Start the API: `npm start`

## Test

`npm test`

The integration test creates a unique user through the HTTP endpoint, verifies the row in PostgreSQL, and deletes the test row during cleanup. GitHub Actions runs the test on every push with a PostgreSQL 16 service.
