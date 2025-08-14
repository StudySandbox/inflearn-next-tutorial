"use client";

import { Provider as JotaiProvider } from "jotai";

interface Props {
  children: React.ReactNode;
}

export default function Providers({ children }: Props) {
  return <JotaiProvider>{children}</JotaiProvider>;
}
