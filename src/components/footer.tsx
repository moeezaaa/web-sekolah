'use client'

import { useState } from 'react'
import { GraduationCap, MapPin, Phone, Mail, Facebook, Instagram, Youtube, Twitter, Linkedin, ArrowUp, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setTimeout(() => {
        setIsSubscribed(false)
        setEmail('')
      }, 3000)
    }
  }

  const quickLinks = [
    {
      title: "Tentang Kami",
      links: [
        { name: "Profil Sekolah", href: "#profil" },
        { name: "Visi & Misi", href: "#profil" },
        { name: "Sejarah", href: "#profil" },
        { name: "Struktur Organisasi", href: "#profil" }
      ]
    },
    {
      title: "Akademik",
      links: [
        { name: "Kurikulum", href: "#akademik" },
        { name: "Guru & Staf", href: "#akademik" },
        { name: "Program Unggulan", href: "#akademik" },
        { name: "Jadwal Pelajaran", href: "#akademik" }
      ]
    },
    {
      title: "Layanan",
      links: [
        { name: "Pendaftaran Online", href: "#pendaftaran" },
        { name: "Virtual Tour", href: "#" },
        { name: "Alumni", href: "#" },
        { name: "Karir", href: "#" }
      ]
    },
    {
      title: "Informasi",
      links: [
        { name: "Berita Terbaru", href: "#kegiatan" },
        { name: "Galeri Foto", href: "#kegiatan" },
        { name: "Pengumuman", href: "#" },
        { name: "FAQ", href: "#" }
      ]
    }
  ]

  const socialLinks = [
    { icon: Facebook, name: "Facebook", url: "#" },
    { icon: Instagram, name: "Instagram", url: "#" },
    { icon: Youtube, name: "YouTube", url: "#" },
    { icon: Twitter, name: "Twitter", url: "#" },
    { icon: Linkedin, name: "LinkedIn", url: "#" }
  ]

  const contactInfo = [
    { icon: MapPin, text: "Jl. Pendidikan No. 123, Depok, Jawa Barat 16412" },
    { icon: Phone, text: "(021) 1234-5678" },
    { icon: Mail, text: "info@smpnusantara.sch.id" }
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* School Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg">
                <GraduationCap className="w-7 h-7 text-blue-900" />
              </div>
              <div>
                <h3 className="text-xl font-bold">SMP Nusantara</h3>
                <p className="text-blue-200 text-sm">Membentuk Generasi Unggul</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Sekolah menengah pertama unggulan yang berkomitmen untuk 
              memberikan pendidikan berkualitas tinggi dengan mengembangkan 
              potensi siswa secara holistik.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start">
                  <info.icon className="w-4 h-4 mr-3 mt-0.5 text-yellow-400 flex-shrink-0" />
                  <span className="text-sm text-gray-300">{info.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          {quickLinks.map((section, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold mb-4 text-yellow-400">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-yellow-400 transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-lg font-semibold mb-2 text-yellow-400">
                Newsletter
              </h4>
              <p className="text-gray-300 text-sm">
                Dapatkan informasi terbaru mengenai pendaftaran, kegiatan, 
                dan prestasi sekolah langsung di email Anda.
              </p>
            </div>
            <div>
              <form onSubmit={handleSubscribe} className="flex space-x-3">
                <Input
                  type="email"
                  placeholder="Masukkan email Anda"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-yellow-400"
                />
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-blue-900 font-semibold"
                >
                  Subscribe
                </Button>
              </form>
              {isSubscribed && (
                <p className="text-green-400 text-sm mt-2">
                  ✓ Terima kasih telah berlangganan newsletter kami!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h4 className="text-lg font-semibold mb-3 text-yellow-400">
                Ikuti Kami
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-blue-900 transition-all duration-300 group"
                    title={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Accreditation */}
            <div className="text-center md:text-right">
              <div className="flex items-center space-x-4 mb-2">
                <span className="text-sm text-gray-400">Terakreditasi A</span>
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-400">
                Sekolah Adiwiyata Nasional 2023
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 bg-gray-950">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-sm text-gray-400">
                © {new Date().getFullYear()} SMP Nusantara. All rights reserved.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Dibuat dengan <Heart className="w-3 h-3 inline text-red-500" /> untuk pendidikan Indonesia
              </p>
            </div>

            <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-xs">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                Kebijakan Privasi
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                Syarat & Ketentuan
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <Button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-blue-900 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 z-40"
        size="icon"
      >
        <ArrowUp className="w-5 h-5" />
      </Button>
    </footer>
  )
}