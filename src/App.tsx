import { lazy } from 'react'
import { MotionConfig } from 'framer-motion'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SmoothScrollProvider } from './hooks/useSmoothScroll'
import { RootLayout } from './layouts/RootLayout'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { visibleProjects } from './data/projects'

const pages = {
  foodgo: lazy(() => import('./pages/FoodgoCase')),
  brochure: lazy(() => import('./pages/BrochureCase')),
  'calendars-2027': lazy(() => import('./pages/CalendarsCase')),
  'kindergarten-process-card': lazy(() => import('./pages/KindergartenCase')),
  recliner: lazy(() => import('./pages/ReclinerCase')),
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<RootLayout />}>
              <Route index element={<Home />} />
              {visibleProjects.map((p) => {
                const Page = pages[p.slug]
                return <Route key={p.slug} path={p.path} element={<Page />} />
              })}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </SmoothScrollProvider>
    </MotionConfig>
  )
}
