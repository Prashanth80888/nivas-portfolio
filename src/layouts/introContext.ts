import { createContext, useContext } from 'react'

/** True once the preloader has finished (or was skipped) — hero animations wait on it. */
export const IntroContext = createContext(false)
export const useIntroDone = () => useContext(IntroContext)
