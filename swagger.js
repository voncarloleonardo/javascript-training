const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Items API",
      version: "1.0.0",
      description: "A barebones REST API documented with Swagger",
    },
    servers: [{ url: "http://localhost:3000", description: "Local server" }],
    components: {
      schemas: {
        Item: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            name: { type: "string", example: "Widget" },
          },
        },
        ItemInput: {
          type: "object",
          required: ["name"],
          properties: {
            name: { type: "string", example: "Widget" },
          },
        },
        Error: {
          type: "object",
          properties: {
            error: { type: "string", example: "Item not found" },
          },
        },
      },
    },
  },
  // Pull annotations from the route files
  apis: ["./routes/*.js"],
};

module.exports = swaggerJSDoc(options);
