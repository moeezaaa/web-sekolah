'use client'

import { useState } from 'react'
import { Users, BookOpen, Calendar, Award, Clock, ChevronRight, Star } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function AcademicSection() {
  const [activeTab, setActiveTab] = useState('guru')

  const guruList = [
    {
      nama: "Dr. Ahmad Wijaya, M.Pd.",
      mapel: "Matematika",
      pengalaman: "15 tahun",
      pendidikan: "S3 Pendidikan Matematika UI",
      prestasi: ["Guru Berprestasi Nasional 2022", "Penulis Buku Matematika SMP"],
      foto: "/api/placeholder/200/200"
    },
    {
      nama: "Dra. Siti Nurhaliza, M.Pd.",
      mapel: "Bahasa Indonesia",
      pengalaman: "12 tahun",
      pendidikan: "S2 Pendidikan Bahasa Indonesia UPI",
      prestasi: ["Guru Teladan Provinsi 2021", "Juri Lomba Debat"],
      foto: "/api/placeholder/200/200"
    },
    {
      nama: "Bambang Sutrisno, S.Pd.",
      mapel: "IPA Fisika",
      pengalaman: "10 tahun",
      pendidikan: "S2 Pendidikan Fisika ITS",
      prestasi: ["Pembimbing Olimpiade Sains", "Inovator Pembelajaran STEM"],
      foto: "/api/placeholder/200/200"
    },
    {
      nama: "Dewi Lestari, S.S.",
      mapel: "Bahasa Inggris",
      pengalaman: "8 tahun",
      pendidikan: "S2 Sastra Inggris UNAIR",
      prestasi: ["TOEFL Instructor Certified", "Cambridge English Teacher"],
      foto: "/api/placeholder/200/200"
    },
    {
      nama: "Rudi Hartono, M.Si.",
      mapel: "IPA Kimia",
      pengalaman: "11 tahun",
      pendidikan: "S2 Pendidikan Kimia UNJ",
      prestasi: ["Pengembang Lab Virtual", "Peneliti Muda"],
      foto: "/api/placeholder/200/200"
    },
    {
      nama: "Maria Santoso, S.Pd.",
      mapel: "IPS Sejarah",
      pengalaman: "9 tahun",
      pendidikan: "S2 Pendidikan Sejarah UIN",
      prestasi: ["Penulis Buku Sejarah Lokal", "Pemandu Museum"],
      foto: "/api/placeholder/200/200"
    }
  ]

  const kurikulum = {
    umum: {
      judul: "Kurikulum Merdeka",
      deskripsi: "Kurikulum yang berfokus pada pengembangan karakter dan kompetensi siswa sesuai minat dan bakatnya.",
      fitur: [
        "Pembelajaran berbasis proyek (Project-Based Learning)",
        "Penguatan profil pelajar Pancasila",
        "Differentiated learning sesuai kemampuan siswa",
        "Integrasi teknologi dalam pembelajaran"
      ]
    },
    unggulan: [
      {
        nama: "Program Bilingual",
        deskripsi: "Pembelajaran dua bahasa (Indonesia-Inggris) untuk mata pelajaran tertentu",
        icon: "🌍"
      },
      {
        nama: "STEM Education",
        deskripsi: "Integrasi Science, Technology, Engineering, dan Mathematics",
        icon: "🔬"
      },
      {
        nama: "Digital Literacy",
        deskripsi: "Pelatihan keterampilan digital dan coding untuk persiapan era 4.0",
        icon: "💻"
      },
      {
        nama: "Character Building",
        deskripsi: "Pengembangan karakter dan kepemimpinan melalui kegiatan terstruktur",
        icon: "🎯"
      },
      {
        nama: "Entrepreneurship",
        deskripsi: "Pengenalan kewirausahaan sejak dini melalui proyek bisnis mini",
        icon: "📈"
      },
      {
        nama: "Environmental Education",
        deskripsi: "Pendidikan lingkungan dan keberlanjutan untuk menciptakan sekolah adiwiyata",
        icon: "🌱"
      }
    ]
  }

  const jadwalKegiatan = [
    {
      hari: "Senin",
      kegiatan: [
        { waktu: "07:00-12:30", kegiatan: "Kegiatan Belajar Mengajar", jenis: "akademik" },
        { waktu: "13:00-14:30", kegiatan: "Ekstrakurikuler Wajib", jenis: "ekstrakurikuler" }
      ]
    },
    {
      hari: "Selasa",
      kegiatan: [
        { waktu: "07:00-12:30", kegiatan: "Kegiatan Belajar Mengajar", jenis: "akademik" },
        { waktu: "13:00-14:30", kegiatan: "Bimbingan Konseling", jenis: "bk" }
      ]
    },
    {
      hari: "Rabu",
      kegiatan: [
        { waktu: "07:00-12:30", kegiatan: "Kegiatan Belajar Mengajar", jenis: "akademik" },
        { waktu: "13:00-14:30", kegiatan: "Club Day", jenis: "ekstrakurikuler" }
      ]
    },
    {
      hari: "Kamis",
      kegiatan: [
        { waktu: "07:00-12:30", kegiatan: "Kegiatan Belajar Mengajar", jenis: "akademik" },
        { waktu: "13:00-14:30", kegiatan: "Pembinaan Prestasi", jenis: "prestasi" }
      ]
    },
    {
      hari: "Jumat",
      kegiatan: [
        { waktu: "07:00-09:00", kegiatan: "Kegiatan Belajar Mengajar", jenis: "akademik" },
        { waktu: "09:00-11:00", kegiatan: "Kegiatan Keagamaan", jenis: "keagamaan" },
        { waktu: "11:00-12:30", kegiatan: "Senam dan Olahraga", jenis: "olahraga" }
      ]
    }
  ]

  const getKegiatanColor = (jenis: string) => {
    switch(jenis) {
      case 'akademik': return 'bg-blue-100 text-blue-800'
      case 'ekstrakurikuler': return 'bg-green-100 text-green-800'
      case 'bk': return 'bg-purple-100 text-purple-800'
      case 'prestasi': return 'bg-yellow-100 text-yellow-800'
      case 'keagamaan': return 'bg-indigo-100 text-indigo-800'
      case 'olahraga': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <section id="akademik" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Akademik
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Program akademik komprehensif dengan kurikulum modern dan tenaga pendidik 
            profesional untuk mengembangkan potensi maksimal setiap siswa.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-full shadow-lg p-1 flex space-x-2">
            <Button
              variant={activeTab === 'guru' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('guru')}
              className={`rounded-full px-6 py-2 transition-all duration-300 ${
                activeTab === 'guru' 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Users className="w-4 h-4 mr-2" />
              Guru & Staf
            </Button>
            <Button
              variant={activeTab === 'kurikulum' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('kurikulum')}
              className={`rounded-full px-6 py-2 transition-all duration-300 ${
                activeTab === 'kurikulum' 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Kurikulum
            </Button>
            <Button
              variant={activeTab === 'jadwal' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('jadwal')}
              className={`rounded-full px-6 py-2 transition-all duration-300 ${
                activeTab === 'jadwal' 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Jadwal
            </Button>
          </div>
        </div>

        {/* Guru & Staf Section */}
        {activeTab === 'guru' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guruList.map((guru, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                <CardHeader className="text-center pb-4">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-12 h-12 text-blue-900" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    {guru.nama}
                  </CardTitle>
                  <p className="text-blue-900 font-medium">{guru.mapel}</p>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-center text-sm text-gray-600">
                      <Award className="w-4 h-4 mr-2 text-yellow-500" />
                      {guru.pengalaman}
                    </div>
                    <div className="flex items-center justify-center text-sm text-gray-600">
                      <BookOpen className="w-4 h-4 mr-2 text-blue-500" />
                      {guru.pendidikan}
                    </div>
                  </div>
                  <div className="space-y-2">
                    {guru.prestasi.map((prestasi, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs mr-1 mb-1">
                        <Star className="w-3 h-3 mr-1" />
                        {prestasi}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Kurikulum Section */}
        {activeTab === 'kurikulum' && (
          <div className="space-y-12">
            {/* Kurikulum Umum */}
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-t-xl">
                <CardTitle className="text-2xl flex items-center">
                  <BookOpen className="w-8 h-8 mr-3" />
                  {kurikulum.umum.judul}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                  {kurikulum.umum.deskripsi}
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {kurikulum.umum.fitur.map((fitur, index) => (
                    <div key={index} className="flex items-start">
                      <ChevronRight className="w-5 h-5 text-blue-900 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{fitur}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Program Unggulan */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Program Unggulan
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {kurikulum.unggulan.map((program, index) => (
                  <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                        {program.icon}
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">
                        {program.nama}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {program.deskripsi}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Jadwal Section */}
        {activeTab === 'jadwal' && (
          <div className="grid lg:grid-cols-2 gap-8">
            {jadwalKegiatan.map((hari, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-white">
                  <CardTitle className="text-lg font-semibold text-gray-900 flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-blue-900" />
                    {hari.hari}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {hari.kegiatan.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-4">
                        <div className="flex items-center text-sm text-gray-500 font-medium">
                          <Clock className="w-4 h-4 mr-1" />
                          {item.waktu}
                        </div>
                        <div className="flex-1">
                          <Badge className={getKegiatanColor(item.jenis)}>
                            {item.kegiatan}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}