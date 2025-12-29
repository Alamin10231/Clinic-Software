import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router';
import { router } from './routes/router';
import { QueryProvider } from './providers/QueryProvider';
import { LanguageProvider } from './contexts/LanguageContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryProvider>
      <LanguageProvider>
        <RouterProvider router={router} />
      </LanguageProvider>
    </QueryProvider>
  </StrictMode>
);
