import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

interface ContactPayload {
  name: string
  email: string
  organisation: string
  message: string
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as ContactPayload
  const { name, email, organisation, message } = body

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 })
  }

  const smtpHost = process.env.SMTP_HOST
  const smtpPort = parseInt(process.env.SMTP_PORT ?? '587', 10)
  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS
  const toEmail = process.env.CONTACT_TO_EMAIL ?? 'gerritsenren2@gmail.com'

  if (!smtpHost || !smtpUser || !smtpPass) {
    return NextResponse.json({ error: 'Email service not configured.' }, { status: 503 })
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: { user: smtpUser, pass: smtpPass },
  })

  await transporter.sendMail({
    from: `"Bluemetric Website" <${smtpUser}>`,
    to: toEmail,
    replyTo: email,
    subject: `Website enquiry from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      organisation ? `Organisation: ${organisation}` : '',
      `\nMessage:\n${message}`,
    ].filter(Boolean).join('\n'),
    html: `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
      ${organisation ? `<p><strong>Organisation:</strong> ${organisation}</p>` : ''}
      <hr />
      <p>${message.replace(/\n/g, '<br />')}</p>
    `,
  })

  return NextResponse.json({ ok: true })
}
