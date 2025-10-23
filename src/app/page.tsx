'use client'

import Header from '@/components/header'
import HeroSection from '@/components/hero-section'
import ProfileSection from '@/components/profile-section'
import AcademicSection from '@/components/academic-section'
import ActivitiesSection from '@/components/activities-section'
import RegistrationSection from '@/components/registration-section'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ProfileSection />
        <AcademicSection />
        <ActivitiesSection />
        <RegistrationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}