'use client'

import { useState, useEffect } from 'react'
import { Play, ArrowRight, Star, Award, Users, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import ScrollReveal from '@/components/scroll-reveal'

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "Membentuk Generasi Unggul",
      subtitle: "Berkarakter, Cerdas, dan Berprestasi",
      description: "SMP Nusantara berkomitmen untuk memberikan pendidikan berkualitas tinggi yang mengembangkan potensi siswa secara holistik.",
      image: "/api/placeholder/1920/800"
    },
    {
      title: "Kurikulum Berbasis Teknologi",
      subtitle: "Persiapkan Masa Depan Digital",
      description: "Integrasi teknologi dalam pembelajaran untuk menciptakan siswa yang siap menghadapi tantangan era modern.",
      image: "/api/placeholder/1920/800"
    },
    {
      title: "Lingkungan Belajar Inspiratif",
      subtitle: "Dukung Pertumbuhan Optimal",
      description: "Fasilitas modern dan lingkungan yang mendukung untuk pengembangan akademik dan non-akademik siswa.",
      image: "/api/placeholder/1920/800"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const stats = [
    { icon: Users, label: "Siswa Aktif", value: "1,200+", color: "text-blue-600" },
    { icon: BookOpen, label: "Program Unggulan", value: "15+", color: "text-green-600" },
    { icon: Award, label: "Prestasi Nasional", value: "50+", color: "text-yellow-600" },
    { icon: Star, label: "Tingkat Kelulusan", value: "98%", color: "text-purple-600" }
  ]

  return (
    <section id="beranda" className="relative min-h-screen">
      {/* Hero Slider */}
      <div className="relative h-screen lg:h-[85vh] overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
            style={{ 
              backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/school-building.jpg')` 
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />
        </div>

        {/* Content */}
        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center text-white">
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-blue-900/80 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
                  Sekolah Menengah Pertama Unggulan
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight">
                {slides[currentSlide].title}
              </h1>
              
              <h2 className="text-xl md:text-2xl lg:text-3xl mb-6 text-blue-100 font-light">
                {slides[currentSlide].subtitle}
              </h2>
              
              <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
                {slides[currentSlide].description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-blue-900 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl"
                >
                  Daftar Sekarang
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
                >
                  <Play className="mr-2 w-5 h-5" />
                  Virtual Tour
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? 'bg-yellow-500 w-8'
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <ScrollReveal delay={200}>
        <div className="py-16 bg-gradient-to-br from-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-6 text-center">
                      <div className={`w-12 h-12 mx-auto mb-4 rounded-full bg-blue-50 flex items-center justify-center ${stat.color}`}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-2">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-600 font-medium">
                        {stat.label}
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Quick Info Section */}
      <ScrollReveal delay={400}>
        <div className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Mengapa Memilih SMP Nusantara?
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Kami menyediakan lingkungan belajar yang kondusif dengan fasilitas modern 
                dan program pendidikan yang komprehensif untuk mengembangkan potensi setiap siswa.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: BookOpen,
                  title: "Kurikulum Modern",
                  description: "Mengintegrasikan teknologi pendidikan dan pembelajaran berbasis proyek untuk mengembangkan keterampilan abad 21.",
                  color: "from-blue-100 to-blue-50",
                  iconColor: "text-blue-900"
                },
                {
                  icon: Users,
                  title: "Guru Berkualitas",
                  description: "Tim pengajar profesional dan berpengalaman yang berdedikasi untuk mendukung perkembangan akademik siswa.",
                  color: "from-green-100 to-green-50",
                  iconColor: "text-green-700"
                },
                {
                  icon: Award,
                  title: "Prestasi Membanggakan",
                  description: "Berbagai prestasi di bidang akademik, olahraga, dan seni yang menunjukkan kualitas pendidikan kami.",
                  color: "from-yellow-100 to-yellow-50",
                  iconColor: "text-yellow-700"
                }
              ].map((item, index) => (
                <ScrollReveal key={index} delay={500 + index * 100}>
                  <div className="text-center group">
                    <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className={`w-10 h-10 ${item.iconColor}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}