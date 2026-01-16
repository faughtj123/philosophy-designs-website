import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import fs from 'fs';
import path from 'path';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const fullName = formData.get('fullName') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const company = formData.get('company') as string;
    const projectType = formData.get('projectType') as string;
    const budget = formData.get('budget') as string;
    const timeline = formData.get('timeline') as string;
    const message = formData.get('message') as string;
    const honeypot = formData.get('honeypot') as string;

    // Anti-spam: honeypot
    if (honeypot) {
      return NextResponse.json({ error: 'Spam detected' }, { status: 400 });
    }

    // Validate required fields
    if (!fullName || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Log lead to JSON
    const lead = {
      fullName,
      email,
      phone,
      company,
      projectType,
      budget,
      timeline,
      message,
      timestamp: new Date().toISOString(),
    };

    const filePath = path.join(process.cwd(), 'data', 'leads.json');
    const leads = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    leads.push(lead);
    fs.writeFileSync(filePath, JSON.stringify(leads, null, 2));

    // Send email to business
    await resend.emails.send({
      from: 'onboarding@resend.dev', // Use your verified domain
      to: 'philosophydesigns@gmail.com',
      subject: 'New Contact Form Submission',
      html: `
        <h1>New Lead</h1>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
        <p><strong>Company:</strong> ${company || 'N/A'}</p>
        <p><strong>Project Type:</strong> ${projectType}</p>
        <p><strong>Budget:</strong> ${budget}</p>
        <p><strong>Timeline:</strong> ${timeline}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    });

    // Send auto-reply to user
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: email,
      subject: 'Thank you for contacting Philosophy Designs',
      html: `
        <p>Dear ${fullName},</p>
        <p>Thank you for reaching out to Philosophy Designs. We have received your inquiry and will respond within 24 hours.</p>
        <p>Best regards,<br>Philosophy Designs Team</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}