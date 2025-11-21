import { NextRequest, NextResponse } from 'next/server'

// Simple validation function
function validateContactData(data: Record<string, unknown>) {
  const errors: string[] = []
  
  if (!data.name || typeof data.name !== 'string' || data.name.length < 2) {
    errors.push('Name must be at least 2 characters')
  }
  
  if (!data.email || typeof data.email !== 'string' || !data.email.includes('@')) {
    errors.push('Invalid email address')
  }
  
  if (!data.subject || typeof data.subject !== 'string' || data.subject.length < 5) {
    errors.push('Subject must be at least 5 characters')
  }
  
  if (!data.message || typeof data.message !== 'string' || data.message.length < 10) {
    errors.push('Message must be at least 10 characters')
  }
  
  return errors
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate the request body
    const validationErrors = validateContactData(body)
    
    if (validationErrors.length > 0) {
      return NextResponse.json(
        { error: 'Invalid form data', details: validationErrors },
        { status: 400 }
      )
    }
    
    const validatedData = body
    
    // Option 1: Send email using a service like Resend, SendGrid, or Nodemailer
    // Example with Resend (you'll need to install and configure it):
    /*
    const { Resend } = require('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)
    
    await resend.emails.send({
      from: 'portfolio@yourdomain.com',
      to: 'koustubhayadiyala36@gmail.com',
      subject: `Portfolio Contact: ${validatedData.subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${validatedData.name}</p>
        <p><strong>Email:</strong> ${validatedData.email}</p>
        <p><strong>Subject:</strong> ${validatedData.subject}</p>
        <p><strong>Message:</strong></p>
        <p>${validatedData.message}</p>
      `
    })
    */
    
    // Option 2: Save to database (if you have one set up)
    /*
    await db.contacts.create({
      data: validatedData
    })
    */
    
    // Option 3: Send to a webhook service like Zapier, Make, or n8n
    /*
    await fetch(process.env.WEBHOOK_URL!, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(validatedData)
    })
    */
    
    // For now, just log the data (you can remove this in production)
    console.log('Contact form submission:', validatedData)
    
    return NextResponse.json(
      { message: 'Message sent successfully!' },
      { status: 200 }
    )
    
  } catch (error) {
    console.error('Contact form error:', error)
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
