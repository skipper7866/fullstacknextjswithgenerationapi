// This file exports the OpenAPI spec as a JavaScript object to avoid file extension issues with Kubb

export const openApiSpec = {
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
  paths: {
    '/health': {
      get: {
        summary: 'Health check endpoint',
        description: 'Returns the health status of the API and database connection',
        tags: ['Health'],
        responses: {
          '200': {
            description: 'API and database are healthy',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/HealthResponse'
                }
              }
            }
          },
          '500': {
            description: 'API or database is unhealthy',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/HealthResponse'
                }
              }
            }
          }
        }
      }
    },
    '/projects': {
      get: {
        summary: 'Get all projects',
        description: 'Retrieve a list of all projects in the portfolio',
        tags: ['Projects'],
        responses: {
          '200': {
            description: 'Successful operation',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Project'
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse'
                }
              }
            }
          }
        }
      },
      post: {
        summary: 'Create a new project',
        description: 'Add a new project to the portfolio',
        tags: ['Projects'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['title', 'description', 'technologies'],
                properties: {
                  title: {
                    type: 'string',
                    maxLength: 255,
                    description: 'Title of the project'
                  },
                  description: {
                    type: 'string',
                    description: 'Description of the project'
                  },
                  imageUrl: {
                    type: 'string',
                    maxLength: 500,
                    description: 'URL to the project image',
                    nullable: true
                  },
                  githubUrl: {
                    type: 'string',
                    maxLength: 500,
                    description: 'URL to the GitHub repository',
                    nullable: true
                  },
                  liveUrl: {
                    type: 'string',
                    maxLength: 500,
                    description: 'URL to the live demo',
                    nullable: true
                  },
                  technologies: {
                    type: 'string',
                    description: 'Comma-separated list of technologies used'
                  }
                }
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'Project created successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Project'
                }
              }
            }
          },
          '400': {
            description: 'Bad request - missing required fields',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse'
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse'
                }
              }
            }
          }
        }
      }
    },
    '/skills': {
      get: {
        summary: 'Get all skills',
        description: 'Retrieve a list of all skills in the portfolio',
        tags: ['Skills'],
        responses: {
          '200': {
            description: 'Successful operation',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Skill'
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse'
                }
              }
            }
          }
        }
      },
      post: {
        summary: 'Create a new skill',
        description: 'Add a new skill to the portfolio',
        tags: ['Skills'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'category', 'proficiency'],
                properties: {
                  name: {
                    type: 'string',
                    maxLength: 100,
                    description: 'Name of the skill'
                  },
                  category: {
                    type: 'string',
                    maxLength: 50,
                    description: 'Category of the skill (e.g., frontend, backend)'
                  },
                  proficiency: {
                    type: 'integer',
                    minimum: 1,
                    maximum: 100,
                    description: 'Proficiency level from 1-100'
                  },
                  icon: {
                    type: 'string',
                    maxLength: 100,
                    description: 'Icon identifier for the skill',
                    nullable: true
                  }
                }
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'Skill created successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Skill'
                }
              }
            }
          },
          '400': {
            description: 'Bad request - missing required fields or invalid proficiency',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse'
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse'
                }
              }
            }
          }
        }
      }
    }
  },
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