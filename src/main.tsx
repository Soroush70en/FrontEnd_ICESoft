import ReactDOM from 'react-dom/client'
import './core/assets/css/index.css'
import {AppRoutes} from '@/app/routing/AppRoutes.tsx';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {SidebarProvider} from '@/core/context/SidebarContext.tsx';
import {default as ThemeProvider} from '@/core/theme/ThemeProvider.tsx';
import CssBaseline from '@mui/material/CssBaseline';

const queryClient = new QueryClient()
ReactDOM.createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <SidebarProvider>
      <ThemeProvider>
        <CssBaseline/>
        <AppRoutes/>
      </ThemeProvider>
    </SidebarProvider>
  </QueryClientProvider>
)
