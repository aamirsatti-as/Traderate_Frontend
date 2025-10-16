import { Suspense, useEffect, useState } from "react";
import LoadingFallback from "./components/LoadingFallback";
import { useAuthStore } from "./lib/store";
import { initTelegramWebApp } from "./lib/telegram";
import { GoogleOAuthProvider } from "@react-oauth/google";
import "antd/dist/reset.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import PublicRoutes from "./routing/publicRotes";
import PrivateRoutes from "./routing/privateRoutes";

const App = () => {
  const { isAuthenticated } = useAuthStore();
  const isTokenAvailable = localStorage.getItem("token");

  const queryClient = new QueryClient();

    // useEffect(() => {
    //   // Initialize Telegram WebApp
    //   const tg = initTelegramWebApp();

    //   // If we're in Telegram and have user data, auto-authenticate
    //   if (tg?.initDataUnsafe?.user?.username) {
    //     const { actions } = useAuthStore.getState();
    //     actions.setTelegramUsername(tg.initDataUnsafe.user.username);
    //   }
    // }, []);
  return (
    <QueryClientProvider client={queryClient}>
      <GoogleOAuthProvider clientId={import.meta.env.VITE_CLIENT_ID || ""}>
        <Suspense fallback={<LoadingFallback />}>
          <ReactQueryDevtools />
          {(isAuthenticated || isTokenAvailable) ? <PrivateRoutes /> : <PublicRoutes />}
        </Suspense>
      </GoogleOAuthProvider>
    </QueryClientProvider>
  );
};

export default App;
