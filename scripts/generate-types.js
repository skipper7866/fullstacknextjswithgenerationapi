const fs = require('fs');
const path = require('path');

// Simplified OpenAPI spec for generation
const openApiSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Portfolio API Documentation',
    version: '1.0.0',
    description: 'API documentation for the Portfolio application'
  },
  components: {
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
  },
  paths: {
    '/health': {
      get: {
        tags: ['Health'],
        responses: {
          '200': { description: 'Health check successful' },
          '500': { description: 'Health check failed' }
        }
      }
    },
    '/projects': {
      get: {
        tags: ['Projects'],
        responses: {
          '200': { description: 'Projects retrieved successfully' },
          '500': { description: 'Internal server error' }
        }
      },
      post: {
        tags: ['Projects'],
        responses: {
          '201': { description: 'Project created successfully' },
          '400': { description: 'Bad request' },
          '500': { description: 'Internal server error' }
        }
      }
    },
    '/skills': {
      get: {
        tags: ['Skills'],
        responses: {
          '200': { description: 'Skills retrieved successfully' },
          '500': { description: 'Internal server error' }
        }
      },
      post: {
        tags: ['Skills'],
        responses: {
          '201': { description: 'Skill created successfully' },
          '400': { description: 'Bad request' },
          '500': { description: 'Internal server error' }
        }
      }
    }
  }
};

// Create generated directory if it doesn't exist
const generatedDir = path.join(__dirname, '..', 'src', 'generated');
if (!fs.existsSync(generatedDir)) {
  fs.mkdirSync(generatedDir, { recursive: true });
}

// Generate TypeScript types from OpenAPI schemas
const generateTypes = () => {
  const { schemas } = openApiSpec.components;
  let typeDefinitions = '// Generated types from OpenAPI specification\n\n';

  // Generate types for each schema
  Object.entries(schemas).forEach(([schemaName, schema]) => {
    typeDefinitions += `export interface ${schemaName} {\n`;
    
    if (schema.properties) {
      Object.entries(schema.properties).forEach(([propName, propSchema]) => {
        const type = getTypescriptType(propSchema);
        typeDefinitions += `  ${propName}${propSchema.nullable ? '?' : ''}: ${type};\n`;
      });
    }
    
    typeDefinitions += '}\n\n';
  });

  // Write types to file
  fs.writeFileSync(path.join(generatedDir, 'types.ts'), typeDefinitions);
  console.log('✅ Generated TypeScript types in src/generated/types.ts');
};

const getTypescriptType = (schema) => {
  if (schema.$ref) {
    const refName = schema.$ref.split('/').pop();
    return refName;
  }

  switch (schema.type) {
    case 'string':
      return 'string';
    case 'integer':
    case 'number':
      return 'number';
    case 'boolean':
      return 'boolean';
    case 'array':
      return 'any[]';
    case 'object':
      return 'Record<string, any>';
    default:
      return 'any';
  }
};

// Generate React Query hooks
const generateHooks = () => {
  const { paths } = openApiSpec;
  let hooksContent = `// Generated React Query hooks from OpenAPI specification
// Note: Install @tanstack/react-query to use these hooks\n\n`;

  Object.entries(paths).forEach(([path, methods]) => {
    Object.entries(methods).forEach(([method, operation]) => {
      const operationId = generateOperationId(path, method);
      const tag = operation.tags?.[0]?.toLowerCase() || 'api';
      
      if (method === 'get') {
        hooksContent += generateUseQueryHook(operationId, path, tag);
      } else if (method === 'post') {
        hooksContent += generateUseMutationHook(operationId, path, tag);
      }
    });
  });

  fs.writeFileSync(path.join(generatedDir, 'hooks.ts'), hooksContent);
  console.log('✅ Generated React Query hooks in src/generated/hooks.ts');
};

const generateOperationId = (path, method) => {
  const pathParts = path.split('/').filter(Boolean);
  return `${method}${pathParts.map(part => 
    part.replace(/[{}]/g, '').replace(/\w+/g, word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    )
  ).join('')}`;
};

const generateUseQueryHook = (operationId, path, tag) => {
  return `
export const use${operationId} = () => {
  // Implement your useQuery hook here
  // return useQuery({
  //   queryKey: ['${tag}', '${path}'],
  //   queryFn: () => fetch('${path}').then(res => res.json()),
  // });
};\n\n`;
};

const generateUseMutationHook = (operationId, path, tag) => {
  return `
export const use${operationId} = () => {
  // Implement your useMutation hook here
  // return useMutation({
  //   mutationKey: ['${tag}', '${path}'],
  //   mutationFn: (data) => fetch('${path}', {
  //     method: 'POST',
  //     body: JSON.stringify(data),
  //   }).then(res => res.json()),
  // });
};\n\n`;
};

// Run generation
generateTypes();
generateHooks();
console.log('🎉 Type generation completed!');