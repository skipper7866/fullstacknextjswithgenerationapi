'use client';

import { useEffect, useState } from 'react';

interface SwaggerUIComponentProps {
  spec?: any;
  url?: string;
}

export default function SwaggerUIComponent({ spec, url }: SwaggerUIComponentProps) {
  const [mounted, setMounted] = useState(false);
  const [SwaggerUI, setSwaggerUI] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    // Dynamically import SwaggerUI on client side only
    import('swagger-ui-react').then((module) => {
      setSwaggerUI(module.default);
    });
  }, []);

  if (!mounted || !SwaggerUI) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading Swagger UI...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="swagger-container">
      <SwaggerUI
        spec={spec}
        url={url || '/api/docs'}
        docExpansion="list"
        defaultModelsExpandDepth={-1}
        persistAuthorization={true}
        displayOperationId={true}
      />
    </div>
  );
}