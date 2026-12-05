"use client";

import { createContext, useContext } from "react";

/** true quando a tela de carregamento já saiu e a abertura pode começar. */
export const IntroContext = createContext(true);
export const useIntroReady = () => useContext(IntroContext);
