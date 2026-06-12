# javascript-training

A barebones Node.js REST API for an `items` resource, documented with Swagger (OpenAPI 3.0).

## Tech stack

- [Express](https://expressjs.com/) — web framework
- [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc) — generates an OpenAPI spec from JSDoc annotations
- [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express) — serves interactive API docs

## Getting started

Requires [Node.js](https://nodejs.org). The app lives in the [`node-training/`](node-training/) folder.

```bash
cd node-training
npm install
npm start
```

The server starts on port `3000` by default (override with the `PORT` environment variable).

Once running:

- **Swagger UI** — http://localhost:3000/api-docs (interactive docs; try endpoints from the browser)
- **Raw OpenAPI spec** — http://localhost:3000/api-docs.json
- **API root** — http://localhost:3000/

## API endpoints

| Method | Path         | Description       |
|--------|--------------|-------------------|
| GET    | `/items`     | List all items    |
| GET    | `/items/:id` | Get one item      |
| POST   | `/items`     | Create an item    |
| PUT    | `/items/:id` | Update an item    |
| DELETE | `/items/:id` | Delete an item    |

### Example

```bash
# Create an item
curl -X POST http://localhost:3000/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Gizmo"}'

# List items
curl http://localhost:3000/items
```

## Project structure

```
.
├── README.md
└── node-training/        # Node.js REST API
    ├── index.js          # Express app entry point; mounts routes + Swagger UI
    ├── swagger.js        # OpenAPI definition and schema components
    ├── routes/
    │   └── items.js      # Items CRUD routes with @openapi annotations
    └── package.json
```

## Note

Data is stored in memory and resets every time the server restarts.
