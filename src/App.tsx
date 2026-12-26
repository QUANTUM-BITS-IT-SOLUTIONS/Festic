import { MotionConfig } from 'framer-motion'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { FesticProvider } from '@/context/FesticContext'
import { CategoriesPage } from '@/pages/CategoriesPage'
import { CityPage } from '@/pages/CityPage'
import { EventDetailsPage } from '@/pages/EventDetailsPage'
import { EventsPage } from '@/pages/EventsPage'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { SellTicketsPage } from '@/pages/SellTicketsPage'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <FesticProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/events/:slug" element={<EventDetailsPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/city/:slug" element={<CityPage />} />
              <Route path="/sell-tickets" element={<SellTicketsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </FesticProvider>
    </MotionConfig>
  )
}

export default App
