import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { FesticProvider } from '@/context/FesticContext'
import { BookingPage } from '@/pages/BookingPage'
import { CategoriesPage } from '@/pages/CategoriesPage'
import { CityPage } from '@/pages/CityPage'
import { EventDetailsPage } from '@/pages/EventDetailsPage'
import { EventsPage } from '@/pages/EventsPage'
import { HomePage } from '@/pages/HomePage'
import { LoginPage } from '@/pages/LoginPage'
import { MyTicketsPage } from '@/pages/MyTicketsPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ProfilePage } from '@/pages/ProfilePage'
import { RegisterPage } from '@/pages/RegisterPage'
import { SellTicketsPage } from '@/pages/SellTicketsPage'

export function App() {
  return (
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
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/my-tickets" element={<MyTicketsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/booking/:eventId" element={<BookingPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </FesticProvider>
  )
}

export default App
