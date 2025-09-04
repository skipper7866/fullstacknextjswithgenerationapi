'use client';

import { useEffect } from 'react';

export default function ApiDocsPage() {
  useEffect(() => {
    // Load Swagger UI from CDN
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/swagger-ui-dist@5.17.14/swagger-ui-bundle.js';
    script.async = true;
    
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://unpkg.com/swagger-ui-dist@5.17.14/swagger-ui.css';
    
    document.head.appendChild(link);
    document.body.appendChild(script);

    script.onload = () => {
      // @ts-ignore
      const SwaggerUIBundle = window.SwaggerUIBundle;
      
      SwaggerUIBundle({
        url: '/api/docs',
        dom_id: '#swagger-ui',
        docExpansion: 'list',
        defaultModelsExpandDepth: -1,
        persistAuthorization: true,
        displayOperationId: true,
      });
    };

    return () => {
      document.head.removeChild(link);
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gray-900 text-white py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold">API Documentation</h1>
          <p className="text-gray-300">Interactive documentation for the Portfolio API</p>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div id="swagger-ui"></div>
      </main>
    </div>
  );
}