import { MotionConfig } from 'framer-motion'
import { useState } from 'react'
import { AppModal } from './components/AppModal'
import { BusinessBanner } from './components/BusinessBanner'
import { FaqAccordion } from './components/FaqAccordion'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { QuickBillPreview } from './components/QuickBillPreview'
import { SavingsEstimator } from './components/SavingsEstimator'
import { SecuritySection } from './components/SecuritySection'
import { ServicesGrid } from './components/ServicesGrid'

export function App() {
  const [appModalOpen, setAppModalOpen] = useState(false)
  const [selectedStore, setSelectedStore] = useState<string | null>(null)

  const handleOpenAppModal = (store?: 'App Store' | 'Google Play') => {
    setSelectedStore(store ?? null)
    setAppModalOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111827]">
        <Navbar onOpenAppModal={() => handleOpenAppModal()} />

        <main>
          <Hero onSelectStore={(store) => handleOpenAppModal(store)} />
          <ServicesGrid />
          <BusinessBanner />
          <SavingsEstimator />
          <QuickBillPreview />
          <SecuritySection />
          <FaqAccordion />
        </main>

        <Footer />

        <AppModal
          open={appModalOpen}
          selectedStore={selectedStore}
          onClose={() => setAppModalOpen(false)}
        />
      </div>
    </MotionConfig>
  )
}

export default App
