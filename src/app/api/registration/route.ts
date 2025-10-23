import { NextResponse } from "next/server";
import ZAI from 'z-ai-web-dev-sdk';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validasi data input
    const requiredFields = [
      'namaLengkap', 'tempatLahir', 'tanggalLahir', 'jenisKelamin', 
      'agama', 'noHp', 'email', 'alamat', 'namaAyah', 'namaIbu', 
      'asalSekolah', 'programPilihan'
    ];
    
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Field ${field} is required` },
          { status: 400 }
        );
      }
    }

    // Generate registration number
    const registrationNumber = `REG-2024-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    
    // Simpan data (dalam implementasi nyata, simpan ke database)
    const registrationData = {
      ...body,
      registrationNumber,
      submittedAt: new Date().toISOString(),
      status: 'pending_verification'
    };

    // Kirim notifikasi email menggunakan ZAI (opsional)
    try {
      const zai = await ZAI.create();
      
      // Generate email content untuk notifikasi
      const emailContent = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are an assistant that generates professional email notifications for school registrations.'
          },
          {
            role: 'user',
            content: `Generate a professional email notification for a new student registration with the following details:
            Name: ${body.namaLengkap}
            Email: ${body.email}
            Phone: ${body.noHp}
            Registration Number: ${registrationNumber}
            Program: ${body.programPilihan}
            
            Create a warm, welcoming email that confirms receipt of the registration and explains next steps.`
          }
        ],
      });

      // Log email content (dalam implementasi nyata, kirim email)
      console.log('Registration Email Content:', emailContent.choices[0]?.message?.content);
      
    } catch (aiError) {
      console.error('AI Email generation failed:', aiError);
      // Continue with registration even if AI fails
    }

    return NextResponse.json({
      success: true,
      message: "Pendaftaran berhasil disubmit!",
      data: {
        registrationNumber,
        status: 'pending_verification',
        submittedAt: registrationData.submittedAt
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses pendaftaran" },
      { status: 500 }
    );
  }
}