"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import SmoothScroll from "./SmoothScroll";
import GSAPInit from "./GSAPInit";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <GSAPInit />
      <SmoothScroll>{children}</SmoothScroll>
    </QueryClientProvider>
  );
}
