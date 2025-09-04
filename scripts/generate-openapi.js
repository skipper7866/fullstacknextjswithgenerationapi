const swaggerJsdoc = require('swagger-jsdoc');
const fs = require('fs');
const yaml = require('yaml');

console.log('📝 Generating OpenAPI specification from JSDoc annotations...');

const openApiSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Portfolio API Documentation',
      version: '1.0.0',
      description: 'API documentation for the Portfolio application',
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'Development server',
      },
    ],
  },
  apis: [
    './src/app/api/**/*.ts',
    './src/app/api/**/*.js',
  ],
});

// Add missing schemas that are referenced in the paths
openApiSpec.components = {
  schemas: {
    Project: {
      type: 'object',
      properties: {
        id: { type: 'integer' },
        title: { type: 'string' },
        description: { type: 'string' },
        imageUrl: { type: 'string', nullable: true },
        githubUrl: { type: 'string', nullable: true },
        liveUrl: { type: 'string', nullable: true },
        technologies: { type: 'string' },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' }
      }
    },
    Skill: {
      type: 'object',
      properties: {
        id: { type: 'integer' },
        name: { type: 'string' },
        category: { type: 'string' },
        proficiency: { type: 'integer' },
        icon: { type: 'string', nullable: true },
        createdAt: { type: 'string', format: 'date-time' }
      }
    },
    Testimonial: {
      type: 'object',
      properties: {
        id: { type: 'integer' },
        name: { type: 'string' },
        role: { type: 'string' },
        company: { type: 'string' },
        content: { type: 'string' },
        rating: { type: 'integer' },
        createdAt: { type: 'string', format: 'date-time' }
      }
    },
    HealthResponse: {
      type: 'object',
      properties: {
        status: { type: 'string' },
        timestamp: { type: 'string', format: 'date-time' },
        database: { type: 'string' },
        error: { type: 'string', nullable: true }
      }
    },
    ErrorResponse: {
      type: 'object',
      properties: {
        error: { type: 'string' }
      }
    }
  }
};

// Fix path references to remove /api prefix since base URL already includes /api
Object.keys(openApiSpec.paths).forEach(path => {
  if (path.startsWith('/api/')) {
    const newPath = path.replace('/api', '');
    openApiSpec.paths[newPath] = openApiSpec.paths[path];
    delete openApiSpec.paths[path];
  }
});

// Save as YAML
const yamlContent = yaml.stringify(openApiSpec, {
  indent: 2,
  simpleKeys: true,
  indentSeq: false
});
fs.writeFileSync('./openapi.yaml', yamlContent);
console.log('✅ OpenAPI YAML generated: openapi.yaml');

// Save as JSON (for Kubb)
fs.writeFileSync('./openapi.json', JSON.stringify(openApiSpec, null, 2));
console.log('✅ OpenAPI JSON generated: openapi.json');

console.log('🎉 OpenAPI specification generation completed!');