import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import './main.css';
import Home from './view/Home.tsx';
import {QueryClientProvider, QueryClient} from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Home/>
    </QueryClientProvider>
  </StrictMode>,
);
