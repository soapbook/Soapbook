import { createContext } from "react";
import type { Page } from "./navigation";

export const NavigationContext = createContext<
  ((page: Page, projectId?: string, fragment?: string) => void) | null
>(null);
