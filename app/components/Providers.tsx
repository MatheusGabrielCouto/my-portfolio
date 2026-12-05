"use client";

import { type ReactNode } from "react";
import { LocaleProvider } from "../contexts/LocaleContext";
import { SiteShell } from "./shell/SiteShell";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider>
      <SiteShell>{children}</SiteShell>
    </LocaleProvider>
  );
}
