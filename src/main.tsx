import { createRoot } from 'react-dom/client';
import axios from 'axios';
import { QueryClientProvider } from '@tanstack/react-query';
// Apps
import './main.css';
import { AppRoutes } from './app/routing/AppRoutes';
import { AuthProvider, setupAxios } from './app/modules/auth';
import { queryClient } from './app/configs/apiRequests/ReactQuery';

setupAxios(axios);
const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <QueryClientProvider client={queryClient}>
      {/* <ReactQueryDevtools buttonPosition="bottom-left" /> */}
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </QueryClientProvider>,
  );
}
