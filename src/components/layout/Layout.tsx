import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Footer } from '@/components/layout/Footer'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { Navbar } from '@/components/layout/Navbar'
import { ScrollProgressBar } from '@/components/common/PremiumMotion'

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1)
      const scrollToTarget = () => {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return true
        }
        return false
      }
      if (!scrollToTarget()) {
        const timer = window.setTimeout(scrollToTarget, 80)
        return () => window.clearTimeout(timer)
      }
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#080812] text-white">
      <ScrollProgressBar />
      {/* Subtle tactile film grain texture */}
      <div aria-hidden="true" className="noise-overlay pointer-events-none fixed inset-0 z-[60]" />
      {/* Ambient floating aurora orbs for true glass refraction */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="animate-float-orb absolute -left-24 -top-24 h-[460px] w-[460px] rounded-full bg-[#7546FF]/[0.22] blur-[130px]" />
        <div className="animate-float-orb-reverse absolute -right-28 top-[22%] h-[420px] w-[420px] rounded-full bg-[#FF4FA3]/[0.16] blur-[135px]" />
        <div className="animate-float-orb absolute bottom-[-120px] left-[28%] h-[440px] w-[440px] rounded-full bg-[#4F46E5]/[0.14] blur-[140px]" />
        <div className="absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_top,rgba(117,70,255,0.16),transparent_68%)]" />
      </div>
      <Navbar />
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer />
      <MobileBottomNav />
    </div>
  )
}
