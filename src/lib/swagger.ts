import swaggerJSDoc from 'swagger-jsdoc';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Portfolio API Documentation',
    version: '1.0.0',
    description: 'API documentation for the Portfolio application',
    contact: {
      name: 'API Support',
      email: 'support@example.com'
    }
  },
  servers: [
    {
      url: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
      description: 'Development server'
    }
  ],
  components: {
    schemas: {
      Project: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'Unique identifier for the project'
          },
          title: {
            type: 'string',
            description: 'Title of the project'
          },
          description: {
            type: 'string',
            description: 'Description of the project'
          },
          imageUrl: {
            type: 'string',
            description: 'URL to the project image',
            nullable: true
          },
          githubUrl: {
            type: 'string',
            description: 'URL to the GitHub repository',
            nullable: true
          },
          liveUrl: {
            type: 'string',
            description: 'URL to the live demo',
            nullable: true
          },
          technologies: {
            type: 'string',
            description: 'Comma-separated list of technologies used'
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Creation timestamp'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'Last update timestamp'
          }
        }
      },
      Skill: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'Unique identifier for the skill'
          },
          name: {
            type: 'string',
            description: 'Name of the skill'
          },
          category: {
            type: 'string',
            description: 'Category of the skill (e.g., frontend, backend)'
          },
          proficiency: {
            type: 'integer',
            description: 'Proficiency level from 1-100'
          },
          icon: {
            type: 'string',
            description: 'Icon identifier for the skill',
            nullable: true
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Creation timestamp'
          }
        }
      },
      HealthResponse: {
        type: 'object',
        properties: {
          status: {
            type: 'string',
            description: 'Service status (healthy/unhealthy)'
          },
          timestamp: {
            type: 'string',
            format: 'date-time',
            description: 'Current timestamp'
          },
          database: {
            type: 'string',
            description: 'Database connection status'
          },
          error: {
            type: 'string',
            description: 'Error message if any',
            nullable: true
          }
        }
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          error: {
            type: 'string',
            description: 'Error message'
          }
        }
      }
    }
  }
};

const options = {
  swaggerDefinition,
  apis: [
    './src/app/api/**/route.ts', // API routes
    './src/lib/swagger.ts' // This file for schemas
  ],
};

export const swaggerSpec = swaggerJSDoc(options);