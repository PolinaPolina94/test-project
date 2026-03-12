import './App.css'
import { FormProvider } from "./app/context/FormProvider.tsx";
import AppRouter from "./app/router/AppRouter.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function App() {

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
      },
    },
  });

  return (
    <QueryClientProvider client={queryClient}>
      <FormProvider>
        <AppRouter />
      </FormProvider>
    </QueryClientProvider>
  )
}

export default App
