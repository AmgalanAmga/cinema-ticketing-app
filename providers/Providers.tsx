"use client";

import { Toaster } from "@/components/ui";
import { ThemeProvider } from "./ThemeProvider";
import { useState, type PropsWithChildren } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const createQueryClient = () => new QueryClient({ defaultOptions: { queries: { retry: 1 } } });

export const Providers = ({ children }: PropsWithChildren) => {
  const [client] = useState(createQueryClient);

  return (
    <ThemeProvider>
      <QueryClientProvider client={client}>
        {children}
        <Toaster richColors position="top-center" />
      </QueryClientProvider>
    </ThemeProvider>
  );
};
