'use client'

import { useState } from 'react'
import { User, Mail, Phone, MapPin, Calendar, FileText, CheckCircle, AlertCircle, Upload, DollarSign, Clock, Users } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function RegistrationSection() {
  const [formData, setFormData] = useState({
    namaLengkap: '',
    tempatLahir: '',
    tanggalLahir: '',
    jenisKelamin: '',
    agama: '',
    alamat: '',
    rt: '',
    rw: '',
    kelurahan: '',
    kecamatan: '',
    kota: '',
    provinsi: '',
    kodePos: '',
    noHp: '',
    email: '',
    namaAyah: '',
    pekerjaanAyah: '',
    noHpAyah: '',
    namaIbu: '',
    pekerjaanIbu: '',
    noHpIbu: '',
    asalSekolah: '',
    alamatSekolah: '',
    nisn: '',
    nilaiRapor: '',
    prestasi: '',
    programPilihan: '',
    infoSource: ''
  })

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/registration', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (response.ok) {
        setIsSubmitted(true)
        // Reset form
        setFormData({
          namaLengkap: '',
          tempatLahir: '',
          tanggalLahir: '',
          jenisKelamin: '',
          agama: '',
          alamat: '',
          rt: '',
          rw: '',
          kelurahan: '',
          kecamatan: '',
          kota: '',
          provinsi: '',
          kodePos: '',
          noHp: '',
          email: '',
          namaAyah: '',
          pekerjaanAyah: '',
          noHpAyah: '',
          namaIbu: '',
          pekerjaanIbu: '',
          noHpIbu: '',
          asalSekolah: '',
          alamatSekolah: '',
          nisn: '',
          nilaiRapor: '',
          prestasi: '',
          programPilihan: '',
          infoSource: ''
        })
      } else {
        alert(result.error || 'Terjadi kesalahan saat mendaftar')
      }
    } catch (error) {
      console.error('Registration error:', error)
      alert('Terjadi kesalahan saat menghubungi server')
    } finally {
      setIsSubmitting(false)
    }
  }

  const biayaPendidikan = [
    {
      item: "Uang Pangkal",
      jumlah: "Rp 5.000.000",
      keterangan: "Dibayarkan sekali di awal pendaftaran"
    },
    {
      item: "SPP Bulanan",
      jumlah: "Rp 750.000",
      keterangan: "Dibayarkan setiap bulan"
    },
    {
      item: "Seragam",
      jumlah: "Rp 1.500.000",
      keterangan: "Seragam lengkap untuk 1 tahun"
    },
    {
      item: "Buku Paket",
      jumlah: "Rp 800.000",
      keterangan: "Buku pelajaran untuk 1 semester"
    },
    {
      item: "Kegiatan Ekstrakurikuler",
      jumlah: "Rp 300.000",
      keterangan: "Per semester"
    }
  ]

  const syaratPendaftaran = [
    "Lulusan SD/MI sederajat",
    "Usia maksimal 15 tahun pada tahun ajaran baru",
    "Melampirkan fotokopi akta kelahiran",
    "Melampirkan fotokopi Kartu Keluarga",
    "Melampirkan rapor kelas 4, 5, dan 6 SD",
    "Pas foto 3x4 (2 lembar) berwarna",
    "Surat keterangan sehat dari dokter",
    "Mengisi formulir pendaftaran online"
  ]

  const tahapanPendaftaran = [
    {
      tahap: "1. Pendaftaran Online",
      periode: "1 April - 30 Mei 2024",
      deskripsi: "Mengisi formulir pendaftaran dan upload dokumen"
    },
    {
      tahap: "2. Seleksi Administrasi",
      periode: "1 - 7 Juni 2024",
      deskripsi: "Verifikasi dokumen dan kelengkapan berkas"
    },
    {
      tahap: "3. Tes Masuk",
      periode: "15 Juni 2024",
      deskripsi: "Tes akademik dan wawancara"
    },
    {
      tahap: "4. Pengumuman",
      periode: "22 Juni 2024",
      deskripsi: "Pengumuman hasil seleksi"
    },
    {
      tahap: "5. Daftar Ulang",
      periode: "24 - 30 Juni 2024",
      deskripsi: "Pembayaran dan konfirmasi pendaftaran"
    }
  ]

  if (isSubmitted) {
    return (
      <section id="pendaftaran" className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="border-0 shadow-xl">
              <CardContent className="p-12 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Pendaftaran Berhasil!
                </h3>
                <p className="text-gray-600 mb-6">
                  Terima kasih telah mendaftar di SMP Nusantara. Tim kami akan menghubungi Anda 
                  dalam 2x24 jam untuk informasi selanjutnya.
                </p>
                <div className="bg-blue-50 p-6 rounded-lg mb-6">
                  <p className="text-sm text-gray-700">
                    <strong>No. Pendaftaran:</strong> REG-2024-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                  </p>
                  <p className="text-sm text-gray-700 mt-2">
                    <strong>Status:</strong> <span className="text-yellow-600">Menunggu Verifikasi</span>
                  </p>
                </div>
                <Button 
                  onClick={() => setIsSubmitted(false)}
                  className="bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600"
                >
                  Form Pendaftaran Baru
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="pendaftaran" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Pendaftaran Online
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Bergabunglah dengan SMP Nusantara dan wujudkan masa depan cerah untuk putra-putri Anda.
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Syarat Pendaftaran */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-t-xl">
              <CardTitle className="flex items-center text-lg">
                <FileText className="w-5 h-5 mr-2" />
                Syarat Pendaftaran
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {syaratPendaftaran.map((syarat, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{syarat}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Biaya Pendidikan */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-green-600 to-green-500 text-white rounded-t-xl">
              <CardTitle className="flex items-center text-lg">
                <DollarSign className="w-5 h-5 mr-2" />
                Biaya Pendidikan
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                {biayaPendidikan.map((biaya, index) => (
                  <div key={index} className="border-b pb-2 last:border-0">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{biaya.item}</p>
                        <p className="text-xs text-gray-500">{biaya.keterangan}</p>
                      </div>
                      <span className="text-sm font-bold text-green-600 ml-2">
                        {biaya.jumlah}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-900">Total Awal</span>
                  <span className="font-bold text-lg text-green-600">Rp 7.600.000</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tahapan Pendaftaran */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-t-xl">
              <CardTitle className="flex items-center text-lg">
                <Clock className="w-5 h-5 mr-2" />
                Tahapan Pendaftaran
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {tahapanPendaftaran.map((tahap, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                      <span className="text-purple-700 font-bold text-xs">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{tahap.tahap}</p>
                      <p className="text-xs text-purple-600 font-medium">{tahap.periode}</p>
                      <p className="text-xs text-gray-500">{tahap.deskripsi}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Registration Form */}
        <Card className="border-0 shadow-xl max-w-4xl mx-auto">
          <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-t-xl">
            <CardTitle className="text-2xl text-center">
              Formulir Pendaftaran Siswa Baru
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <Alert className="mb-6 bg-blue-50 border-blue-200">
              <AlertCircle className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-800">
                Pastikan semua data yang diisi adalah benar dan dapat dipertanggungjawabkan. 
                Data palsu dapat menyebabkan pembatalan pendaftaran.
              </AlertDescription>
            </Alert>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Data Pribadi */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <User className="w-5 h-5 mr-2 text-blue-900" />
                  Data Pribadi Calon Siswa
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      name="namaLengkap"
                      value={formData.namaLengkap}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan nama lengkap"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tempat Lahir *
                    </label>
                    <input
                      type="text"
                      name="tempatLahir"
                      value={formData.tempatLahir}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan tempat lahir"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tanggal Lahir *
                    </label>
                    <input
                      type="date"
                      name="tanggalLahir"
                      value={formData.tanggalLahir}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Jenis Kelamin *
                    </label>
                    <select
                      name="jenisKelamin"
                      value={formData.jenisKelamin}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                    >
                      <option value="">Pilih Jenis Kelamin</option>
                      <option value="L">Laki-laki</option>
                      <option value="P">Perempuan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Agama *
                    </label>
                    <select
                      name="agama"
                      value={formData.agama}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                    >
                      <option value="">Pilih Agama</option>
                      <option value="Islam">Islam</option>
                      <option value="Kristen">Kristen</option>
                      <option value="Katolik">Katolik</option>
                      <option value="Hindu">Hindu</option>
                      <option value="Buddha">Buddha</option>
                      <option value="Konghucu">Konghucu</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      No. HP *
                    </label>
                    <input
                      type="tel"
                      name="noHp"
                      value={formData.noHp}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="08xx-xxxx-xxxx"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>
              </div>

              {/* Alamat */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-blue-900" />
                  Alamat Lengkap
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Alamat *
                    </label>
                    <textarea
                      name="alamat"
                      value={formData.alamat}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan alamat lengkap"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      RT
                    </label>
                    <input
                      type="text"
                      name="rt"
                      value={formData.rt}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="RT"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      RW
                    </label>
                    <input
                      type="text"
                      name="rw"
                      value={formData.rw}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="RW"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Kelurahan *
                    </label>
                    <input
                      type="text"
                      name="kelurahan"
                      value={formData.kelurahan}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan kelurahan"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Kecamatan *
                    </label>
                    <input
                      type="text"
                      name="kecamatan"
                      value={formData.kecamatan}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan kecamatan"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Kota *
                    </label>
                    <input
                      type="text"
                      name="kota"
                      value={formData.kota}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan kota"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Provinsi *
                    </label>
                    <input
                      type="text"
                      name="provinsi"
                      value={formData.provinsi}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan provinsi"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Kode Pos *
                    </label>
                    <input
                      type="text"
                      name="kodePos"
                      value={formData.kodePos}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan kode pos"
                    />
                  </div>
                </div>
              </div>

              {/* Data Orang Tua */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Users className="w-5 h-5 mr-2 text-blue-900" />
                  Data Orang Tua/Wali
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Ayah *
                    </label>
                    <input
                      type="text"
                      name="namaAyah"
                      value={formData.namaAyah}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan nama ayah"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pekerjaan Ayah *
                    </label>
                    <input
                      type="text"
                      name="pekerjaanAyah"
                      value={formData.pekerjaanAyah}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan pekerjaan ayah"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      No. HP Ayah *
                    </label>
                    <input
                      type="tel"
                      name="noHpAyah"
                      value={formData.noHpAyah}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="08xx-xxxx-xxxx"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Ibu *
                    </label>
                    <input
                      type="text"
                      name="namaIbu"
                      value={formData.namaIbu}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan nama ibu"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pekerjaan Ibu *
                    </label>
                    <input
                      type="text"
                      name="pekerjaanIbu"
                      value={formData.pekerjaanIbu}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan pekerjaan ibu"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      No. HP Ibu *
                    </label>
                    <input
                      type="tel"
                      name="noHpIbu"
                      value={formData.noHpIbu}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="08xx-xxxx-xxxx"
                    />
                  </div>
                </div>
              </div>

              {/* Data Pendidikan */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-blue-900" />
                  Data Pendidikan Sebelumnya
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Asal Sekolah *
                    </label>
                    <input
                      type="text"
                      name="asalSekolah"
                      value={formData.asalSekolah}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan nama sekolah asal"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      NISN *
                    </label>
                    <input
                      type="text"
                      name="nisn"
                      value={formData.nisn}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan NISN"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Alamat Sekolah *
                    </label>
                    <textarea
                      name="alamatSekolah"
                      value={formData.alamatSekolah}
                      onChange={handleInputChange}
                      required
                      rows={2}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Masukkan alamat sekolah"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rata-rata Nilai Rapor *
                    </label>
                    <input
                      type="text"
                      name="nilaiRapor"
                      value={formData.nilaiRapor}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Contoh: 85.5"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prestasi (jika ada)
                    </label>
                    <textarea
                      name="prestasi"
                      value={formData.prestasi}
                      onChange={handleInputChange}
                      rows={2}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                      placeholder="Sebutkan prestasi yang pernah diraih"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Tambahan</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Program Pilihan *
                    </label>
                    <select
                      name="programPilihan"
                      value={formData.programPilihan}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                    >
                      <option value="">Pilih Program</option>
                      <option value="regular">Reguler</option>
                      <option value="bilingual">Bilingual</option>
                      <option value="stem">STEM</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mengetahui SMP Nusantara dari *
                    </label>
                    <select
                      name="infoSource"
                      value={formData.infoSource}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                    >
                      <option value="">Pilih Sumber Informasi</option>
                      <option value="website">Website</option>
                      <option value="social-media">Media Sosial</option>
                      <option value="teman">Teman/Kerabat</option>
                      <option value="brosur">Brosur</option>
                      <option value="acara">Acara Sekolah</option>
                      <option value="lainnya">Lainnya</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Agreement */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <label className="flex items-start">
                  <input
                    type="checkbox"
                    required
                    className="mt-1 mr-3"
                  />
                  <span className="text-sm text-gray-700">
                    Saya menyatakan bahwa data yang diisi adalah benar dan dapat dipertanggungjawabkan. 
                    Saya bersedia mengikuti semua prosedur pendaftaran yang berlaku di SMP Nusantara.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-blue-900 to-blue-700 hover:from-blue-800 hover:to-blue-600 text-white px-12 py-3 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Mengirim...
                    </>
                  ) : (
                    'Kirim Pendaftaran'
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}