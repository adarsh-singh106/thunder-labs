import { createBrowserRouter } from 'react-router-dom'
import Landing from './pages/Landing'
import Onboarding from './pages/Onboarding'
import Learn from './pages/Learn'
import Concept from './pages/Concept'
import NotFound from './pages/NotFound'

export const router = createBrowserRouter([
  { path: '/',                                    element: <Landing /> },
  { path: '/onboarding',                          element: <Onboarding /> },
  { path: '/learn',                               element: <Learn /> },
  { path: '/learn/js/:topicId',                   element: <Concept /> },
  { path: '/learn/js/:topicId/:subtopicId',       element: <Concept /> },
  { path: '*',                                    element: <NotFound /> },
], {
  future: {
    v7_relativeSplatPath: true,
    v7_fetcherPersist: true,
    v7_normalizeFormMethod: true,
    v7_partialHydration: true,
    v7_skipActionErrorRevalidation: true,
  }
})
