import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'

const HomePage = lazy(() => import('../pages/HomePage'))
const AboutPage = lazy(() => import('../pages/AboutPage'))
const InteriorDesignPage = lazy(() => import('../pages/InteriorDesignPage'))
const PvcDoorsPage = lazy(() => import('../pages/PvcDoorsPage'))
const PvcWindowsPage = lazy(() => import('../pages/PvcWindowsPage'))
const ModularKitchenPage = lazy(() => import('../pages/ModularKitchenPage'))
const ProjectsPage = lazy(() => import('../pages/ProjectsPage'))
const ContactPage = lazy(() => import('../pages/ContactPage'))

function PageFallback() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-6">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#EAE8E1] border-t-[#737C62]" />
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/interior-design" element={<InteriorDesignPage />} />
        <Route path="/pvc-doors" element={<PvcDoorsPage />} />
        <Route path="/pvc-windows" element={<PvcWindowsPage />} />
        <Route path="/modular-kitchen" element={<ModularKitchenPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Suspense>
  )
}
