import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { Spinner } from './components/ui'
import Home from './pages/Home'
import About from './pages/About'
import Divisions from './pages/Divisions'
import Drugstores, { BranchDetail } from './pages/Drugstores'
import Poultry from './pages/Poultry'
import Products from './pages/Products'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

const AdminApp = lazy(() => import('./admin/AdminApp'))

export default function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<Suspense fallback={<Spinner />}><AdminApp /></Suspense>} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="divisions" element={<Divisions />} />
        <Route path="pharmaceuticals" element={<Navigate to="/drugstores" replace />} />
        <Route path="drugstores" element={<Drugstores />} />
        <Route path="drugstores/:id" element={<BranchDetail />} />
        <Route path="poultry" element={<Poultry />} />
        <Route path="products" element={<Products />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
