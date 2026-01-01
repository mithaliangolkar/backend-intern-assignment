module.exports = {
  openapi: "3.0.0",
  info: {
    title: "Backend Intern API",
    version: "1.0.0",
    description: "API documentation for Backend Intern Assignment",
  },
  servers: [
    {
      url: "http://localhost:5000",
    },
  ],
  paths: {
    "/api/v1/auth/register": {
      post: {
        summary: "Register a new user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  email: { type: "string" },
                  password: { type: "string" },
                  role: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: "User registered successfully",
          },
        },
      },
    },

    "/api/v1/auth/login": {
      post: {
        summary: "Login user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  email: { type: "string" },
                  password: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: "Login successful",
          },
        },
      },
    },

    "/api/v1/tasks": {
      get: {
        summary: "Get all tasks",
        responses: {
          200: {
            description: "Tasks fetched successfully",
          },
        },
      },
      post: {
        summary: "Create a task",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  description: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: "Task created",
          },
        },
      },
    },
  },
};
