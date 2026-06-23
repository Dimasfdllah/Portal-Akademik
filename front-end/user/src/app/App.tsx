import { RouterProvider } from 'react-router';
import { router } from './routes';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    // Suppress known Recharts duplicate key warnings from internal components
    const originalError = console.error;
    console.error = (...args) => {
      if (
        typeof args[0] === 'string' &&
        args[0].includes('Encountered two children with the same key')
      ) {
        // Suppress this specific warning from Recharts internal components
        return;
      }
      originalError.apply(console, args);
    };

    return () => {
      console.error = originalError;
    };
  }, []);

  return <RouterProvider router={router} />;
}

export default App;