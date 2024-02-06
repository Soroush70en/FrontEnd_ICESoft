import ReactDOM from 'react-dom/client';
import './core/assets/css/index.css';
import {AppRoutes} from '@/app/routing/AppRoutes.tsx';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {SidebarProvider} from '@/core/context/SidebarContext.tsx';
import ThemeProvider from '@/core/theme/ThemeProvider.tsx';
import {CacheProvider} from '@emotion/react';
import CssBaseline from '@mui/material/CssBaseline';
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';
import {prefixer} from 'stylis';
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {LoadingProvider} from '@/core/context/Loading.tsx';
import {UserProvider} from '@/core/context/UserContext.tsx';

const cacheRtl = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin]
});
const queryClient = new QueryClient();
ReactDOM.createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <SidebarProvider>
      <CacheProvider value={cacheRtl}>
        <ThemeProvider>
          <CssBaseline/>
          <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={true}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
          />
          <UserProvider>
            <LoadingProvider>
              <AppRoutes/>
            </LoadingProvider>
          </UserProvider>
        </ThemeProvider>
      </CacheProvider>
    </SidebarProvider>
  </QueryClientProvider>
);
