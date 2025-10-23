import { NextResponse } from "next/server";
import ZAI from 'z-ai-web-dev-sdk';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validasi data input
    const requiredFields = ['nama', 'email', 'subjek', 'pesan'];
    
    for (const field of requiredFields) {
      if (!body[field] || body[field].trim() === '') {
        return NextResponse.json(
          { error: `Field ${field} is required` },
          { status: 400 }
        );
      }
    }

    // Validasi format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Format email tidak valid" },
        { status: 400 }
      );
    }

    // Simpan data kontak (dalam implementasi nyata, simpan ke database)
    const contactData = {
      ...body,
      submittedAt: new Date().toISOString(),
      status: 'new'
    };

    // Generate auto-reply menggunakan ZAI
    try {
      const zai = await ZAI.create();
      
      const autoReply = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are a professional school administrator assistant. Generate warm, professional auto-reply messages for parent inquiries.'
          },
          {
            role: 'user',
            content: `Generate a professional auto-reply message for a parent inquiry with the following details:
            Name: ${body.nama}
            Email: ${body.email}
            Subject: ${body.subjek}
            
            Create a warm, reassuring message that:
            1. Acknowledges receipt of their inquiry
            2. Provides expected response time (within 24 hours)
            3. Includes contact information for urgent matters
            4. Maintains professional school tone
            5. Is written in Indonesian`
          }
        ],
      });

      // Log auto-reply content (dalam implementasi nyata, kirim email)
      console.log('Auto-reply Content:', autoReply.choices[0]?.message?.content);
      
    } catch (aiError) {
      console.error('AI auto-reply generation failed:', aiError);
      // Continue with contact submission even if AI fails
    }

    // Kategorikan subjek untuk routing yang tepat
    let category = 'general';
    const subject = body.subjek.toLowerCase();
    if (subject.includes('pendaftaran') || subject.includes('registration')) {
      category = 'admission';
    } else if (subject.includes('akademik') || subject.includes('academic')) {
      category = 'academic';
    } else if (subject.includes('fasilitas') || subject.includes('facility')) {
      category = 'facility';
    } else if (subject.includes('kunjungan') || subject.includes('visit')) {
      category = 'visit';
    }

    return NextResponse.json({
      success: true,
      message: "Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.",
      data: {
        category,
        submittedAt: contactData.submittedAt,
        referenceNumber: `CNT-${Date.now()}`
      }
    });

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat mengirim pesan" },
      { status: 500 }
    );
  }
}