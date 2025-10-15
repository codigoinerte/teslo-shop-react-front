import { RouterProvider } from "react-router"
import { appRouter } from "./app.router"

import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query"
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Toaster } from 'sonner';
import type { PropsWithChildren } from "react";
import { CustomFullScreenLoading } from "./components/custom/CustomFullScreenLoading";
import { useAuthStore } from "./auth/store/atuh.store";

const queryClient = new QueryClient();
const CheckAuthProvider = ({children}:PropsWithChildren) => {
  
  const checkAuhStatus = useAuthStore(state => state.checkAuthStatus);

  const { isLoading } =   useQuery({
                            queryKey: ['auth'],
                            queryFn: checkAuhStatus,
                            retry: false,
                            refetchInterval: 1000 * 60 * 1.5,
                          });
  
  if(isLoading) return <CustomFullScreenLoading />;

  return children;
}
export const TesloShopApp = () => {


  return (
    <QueryClientProvider client={queryClient}>
      <Toaster/>

      {/* Custom provider */}
      <CheckAuthProvider>
        <RouterProvider 
          router={appRouter}
        />
      </CheckAuthProvider>

       <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}
