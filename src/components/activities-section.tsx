'use client'

import { useState } from 'react'
import { Calendar, Image, Newspaper, Trophy, Users, Heart, Eye, Clock, ChevronRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function ActivitiesSection() {
  const [activeFilter, setActiveFilter] = useState('semua')
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const galeriKategori = [
    { id: 'semua', nama: 'Semua' },
    { id: 'akademik', nama: 'Akademik' },
    { id: 'olahraga', nama: 'Olahraga' },
    { id: 'seni', nama: 'Seni & Budaya' },
    { id: 'sosial', nama: 'Sosial' }
  ]

  const galeriFoto = [
    {
      id: 1,
      kategori: 'akademik',
      judul: 'Olimpiade Sains Nasional',
      deskripsi: 'Tim SMP Nusantara berhasil meraih medali emas dalam Olimpiade Sains Nasional',
      tanggal: '15 Maret 2024',
      gambar: '/science-fair.jpg'
    },
    {
      id: 2,
      kategori: 'olahraga',
      judul: 'Juara Basket Antar Sekolah',
      deskripsi: 'Tim basket putra berhasil menjadi juara dalam kompetisi tingkat kota',
      tanggal: '20 Maret 2024',
      gambar: '/sports.jpg'
    },
    {
      id: 3,
      kategori: 'seni',
      judul: 'Festival Seni Sekolah',
      deskripsi: 'Pentas seni tahunan menampilkan berbagai bakat siswa dalam musik dan tari',
      tanggal: '10 Maret 2024',
      gambar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      kategori: 'sosial',
      judul: 'Bakti Sosial Ramadhan',
      deskripsi: 'Kegiatan berbagi takjil dan santunan anak yatim dalam rangka bulan Ramadhan',
      tanggal: '5 Maret 2024',
      gambar: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=300&fit=crop'
    },
    {
      id: 5,
      kategori: 'akademik',
      judul: 'Science Fair 2024',
      deskripsi: 'Pameran karya ilmiah siswa dengan berbagai inovasi teknologi',
      tanggal: '1 Maret 2024',
      gambar: '/science-fair.jpg'
    },
    {
      id: 6,
      kategori: 'olahraga',
      judul: 'Lomba Renang Antar Kelas',
      deskripsi: 'Kompetisi renang untuk meningkatkan semangat olahraga siswa',
      tanggal: '25 Februari 2024',
      gambar: '/sports.jpg'
    }
  ]

  const beritaTerbaru = [
    {
      id: 1,
      judul: 'SMP Nusantara Raih Penghargaan Sekolah Adiwiyata Nasional',
      kategori: 'Prestasi',
      tanggal: '28 Maret 2024',
      penulis: 'Admin SMP Nusantara',
      gambar: '/school-building.jpg',
      excerpt: 'SMP Nusantara berhasil meraih penghargaan Sekolah Adiwiyata Nasional tahun 2024 berkat komitmen dalam pelestarian lingkungan.',
      views: 1250,
      likes: 89
    },
    {
      id: 2,
      judul: 'Program Bilingual Resmi Diluncurkan',
      kategori: 'Akademik',
      tanggal: '25 Maret 2024',
      penulis: 'Tim Kurikulum',
      gambar: '/classroom.jpg',
      excerpt: 'Program pembelajaran bilingual untuk mata pelajaran IPA dan Matematika resmi diluncurkan untuk meningkatkan kompetensi global siswa.',
      views: 980,
      likes: 67
    },
    {
      id: 3,
      judul: 'Kerjasama dengan Universitas Teknologi Indonesia',
      kategori: 'Kerjasama',
      tanggal: '20 Maret 2024',
      penulis: 'Humas SMP Nusantara',
      gambar: '/teaching.jpg',
      excerpt: 'Penandatanganan MoU dengan UTI untuk program pengembangan STEM dan beasiswa prestasi.',
      views: 756,
      likes: 45
    },
    {
      id: 4,
      judul: 'Peresmian Laboratorium Digital Baru',
      kategori: 'Fasilitas',
      tanggal: '15 Maret 2024',
      penulis: 'Admin SMP Nusantara',
      gambar: '/classroom.jpg',
      excerpt: 'Laboratorium digital dengan perangkat modern untuk mendukung pembelajaran era 4.0 telah diresmikan.',
      views: 623,
      likes: 38
    }
  ]

  const upcomingEvents = [
    {
      judul: 'Ujian Sekolah',
      tanggal: '15-20 April 2024',
      deskripsi: 'Ujian sekolah untuk kelas IX',
      icon: <Trophy className="w-5 h-5" />,
      warna: 'bg-blue-100 text-blue-800'
    },
    {
      judul: 'Pentas Seni',
      tanggal: '25 April 2024',
      deskripsi: 'Pertunjukan seni tahunan',
      icon: <Users className="w-5 h-5" />,
      warna: 'bg-purple-100 text-purple-800'
    },
    {
      judul: 'Study Tour',
      tanggal: '2-4 Mei 2024',
      deskripsi: 'Kunjungan edukatif ke Yogyakarta',
      icon: <Calendar className="w-5 h-5" />,
      warna: 'bg-green-100 text-green-800'
    },
    {
      judul: 'Perpisahan Kelas IX',
      tanggal: '15 Mei 2024',
      deskripsi: 'Acara perpisahan dan pelepasan siswa',
      icon: <Heart className="w-5 h-5" />,
      warna: 'bg-red-100 text-red-800'
    }
  ]

  const filteredGaleri = activeFilter === 'semua' 
    ? galeriFoto 
    : galeriFoto.filter(item => item.kategori === activeFilter)

  return (
    <section id="kegiatan" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Kegiatan & Berita
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Dokumentasi kegiatan sekolah dan berita terkini seputar dunia pendidikan 
            di SMP Nusantara.
          </p>
        </div>

        {/* Upcoming Events */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
            <Calendar className="w-7 h-7 mr-3 text-blue-900" />
            Kegiatan Mendatang
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${event.warna}`}>
                    {event.icon}
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{event.judul}</h4>
                  <p className="text-sm text-gray-600 mb-2">{event.tanggal}</p>
                  <p className="text-sm text-gray-500">{event.deskripsi}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Galeri Foto */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-gray-900 flex items-center">
              <Image className="w-7 h-7 mr-3 text-blue-900" />
              Galeri Foto
            </h3>
            <div className="flex space-x-2">
              {galeriKategori.map((kategori) => (
                <Button
                  key={kategori.id}
                  variant={activeFilter === kategori.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveFilter(kategori.id)}
                  className={`rounded-full transition-all duration-300 ${
                    activeFilter === kategori.id
                      ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {kategori.nama}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGaleri.map((foto) => (
              <Card key={foto.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer" onClick={() => setSelectedImage(foto.id)}>
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={foto.gambar} 
                    alt={foto.judul}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h4 className="font-semibold text-sm">{foto.judul}</h4>
                  </div>
                </div>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600 mb-2">{foto.deskripsi}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {foto.tanggal}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {foto.kategori}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Berita Terbaru */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
            <Newspaper className="w-7 h-7 mr-3 text-blue-900" />
            Berita Terbaru
          </h3>
          <div className="grid lg:grid-cols-2 gap-8">
            {beritaTerbaru.map((berita) => (
              <Card key={berita.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                <div className="flex flex-col lg:flex-row">
                  <div className="lg:w-2/5 overflow-hidden rounded-t-lg lg:rounded-l-lg lg:rounded-t-none">
                    <img 
                      src={berita.gambar} 
                      alt={berita.judul}
                      className="w-full h-48 lg:h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="lg:w-3/5 p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="secondary" className="text-xs">
                        {berita.kategori}
                      </Badge>
                      <span className="text-xs text-gray-500">{berita.tanggal}</span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-blue-900 transition-colors duration-300">
                      {berita.judul}
                    </h4>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {berita.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span className="flex items-center">
                          <Eye className="w-3 h-3 mr-1" />
                          {berita.views}
                        </span>
                        <span className="flex items-center">
                          <Heart className="w-3 h-3 mr-1" />
                          {berita.likes}
                        </span>
                      </div>
                      <Button variant="ghost" size="sm" className="text-blue-900 hover:text-blue-700 p-0">
                        Baca Selengkapnya
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Image Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl w-full">
              <img 
                src={galeriFoto.find(f => f.id === selectedImage)?.gambar} 
                alt=""
                className="w-full h-auto rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300"
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}