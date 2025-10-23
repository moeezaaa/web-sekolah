'use client'

import { History, Target, Users, Award, BookOpen, Lightbulb } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function ProfileSection() {
  const visiMisi = {
    visi: "Terwujudnya peserta didik yang beriman, bertaqwa, cerdas, terampil, mandiri, dan berwawasan global berlandaskan nilai-nilai kebangsaan.",
    misi: [
      "Menyelenggarakan pendidikan yang berkualitas dengan mengembangkan potensi peserta didik secara optimal.",
      "Membangun karakter peserta didik yang berintegritas, disiplin, dan bertanggung jawab.",
      "Mengembangkan pembelajaran inovatif berbasis teknologi untuk persiapan era digital.",
      "Menumbuhkan jiwa kepemimpinan dan kepedulian sosial melalui kegiatan ekstrakurikuler.",
      "Menciptakan lingkungan belajar yang kondusif, aman, dan menyenangkan."
    ]
  }

  const strukturOrganisasi = [
    { jabatan: "Kepala Sekolah", nama: "Dr. Ahmad Wijaya, M.Pd." },
    { jabatan: "Wakil Kepala Sekolah Bidang Kurikulum", nama: "Dra. Siti Nurhaliza, M.Pd." },
    { jabatan: "Wakil Kepala Sekolah Bidang Kesiswaan", nama: "Bambang Sutrisno, S.Pd." },
    { jabatan: "Wakil Kepala Sekolah Bidang Sarana & Prasarana", nama: "Ir. Hendra Kusuma, M.T." },
    { jabatan: "Kepala Perpustakaan", nama: "Dewi Lestari, S.S." },
    { jabatan: "Kepala Laboratorium", nama: "Rudi Hartono, M.Si." }
  ]

  const sejarahSingkat = {
    tahunBerdiri: "1985",
    pendiri: "Yayasan Pendidikan Nusantara",
    milestone: [
      { tahun: "1985", peristiwa: "Berdiri dengan 3 kelas dan 90 siswa" },
      { tahun: "1995", peristiwa: "Pembangunan gedung baru dan laboratorium" },
      { tahun: "2005", peristiwan: "Meraih akreditasi A" },
      { tahun: "2015", peristiwa: "Implementasi kurikulum berbasis teknologi" },
      { tahun: "2020", peristiwa: "Menjadi sekolah adiwiyata nasional" },
      { tahun: "2023", peristiwa: "Meraih sekolah unggulan tingkat provinsi" }
    ]
  }

  return (
    <section id="profil" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Profil Sekolah
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Mengenal lebih dekat SMP Nusantara, lembaga pendidikan yang telah 
            berkontribusi dalam mencetak generasi unggul selama lebih dari tiga dekade.
          </p>
        </div>

        {/* Visi dan Misi */}
        <div className="mb-20">
          <Card className="border-0 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-t-xl">
              <CardTitle className="flex items-center text-2xl">
                <Target className="w-8 h-8 mr-3" />
                Visi & Misi
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <Lightbulb className="w-6 h-6 mr-2 text-yellow-500" />
                  Visi
                </h3>
                <p className="text-gray-700 leading-relaxed text-lg italic bg-blue-50 p-6 rounded-lg border-l-4 border-blue-900">
                  {visiMisi.visi}
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <BookOpen className="w-6 h-6 mr-2 text-green-600" />
                  Misi
                </h3>
                <ul className="space-y-3">
                  {visiMisi.misi.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center flex-shrink-0 mr-3 mt-0.5">
                        <span className="text-blue-900 font-semibold text-sm">{index + 1}</span>
                      </span>
                      <span className="text-gray-700 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Struktur Organisasi */}
        <div className="mb-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Struktur Organisasi
            </h3>
            <p className="text-gray-600">
              Tim kepemimpinan yang berdedikasi untuk kemajuan sekolah
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {strukturOrganisasi.map((orang, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center mr-4">
                      <Users className="w-6 h-6 text-blue-900" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {orang.jabatan}
                      </h4>
                    </div>
                  </div>
                  <p className="text-gray-700 font-medium">{orang.nama}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sejarah Singkat */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Sejarah Singkat
            </h3>
            <p className="text-gray-600">
              Perjalanan SMP Nusantara dari masa ke masa
            </p>
          </div>

          <Card className="border-0 shadow-xl">
            <CardContent className="p-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center mb-6">
                    <History className="w-8 h-8 text-blue-900 mr-3" />
                    <h4 className="text-xl font-semibold text-gray-900">
                      Didirikan Tahun {sejarahSingkat.tahunBerdiri}
                    </h4>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    SMP Nusantara didirikan oleh {sejarahSingkat.pendiri} dengan komitmen 
                    untuk menyediakan pendidikan berkualitas bagi generasi muda. Dimulai dengan 
                    3 kelas dan 90 siswa, sekolah ini terus berkembang menjadi lembaga pendidikan 
                    unggulan yang diakui secara nasional.
                  </p>
                  <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-6 rounded-lg border-l-4 border-yellow-500">
                    <p className="text-gray-800 italic">
                      "Pendidikan adalah investasi terbaik untuk masa depan bangsa. 
                      Kami berkomitmen untuk terus meningkatkan kualitas pendidikan 
                      demi mencetak generasi yang cerdas, berkarakter, dan berdaya saing global."
                    </p>
                    <p className="text-sm text-gray-600 mt-2 font-medium">
                      — Pendiri, {sejarahSingkat.pendiri}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <Award className="w-6 h-6 mr-2 text-yellow-600" />
                    Milestone Penting
                  </h4>
                  <div className="space-y-4">
                    {sejarahSingkat.milestone.map((item, index) => (
                      <div key={index} className="flex items-start group">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center flex-shrink-0 mr-4 group-hover:scale-110 transition-transform duration-300">
                          <span className="text-white font-bold">{item.tahun}</span>
                        </div>
                        <div className="pt-2">
                          <p className="text-gray-700 font-medium">{item.peristiwa}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}