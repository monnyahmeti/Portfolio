import type { NextApiRequest, NextApiResponse } from 'next';
import { Resend } from 'resend';

const resend = new Resend('re_QYkoy1n9_AZptwdJbVCRtYf515rUjNjCq');

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, phone, date, notes, serviceName, service } = req.body;

  // Basic Server-side validation
  if (!name || !email) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const subject = serviceName 
      ? `New Service Booking: ${serviceName}` 
      : service 
        ? `Service Interest: ${service}`
        : `New Quote Request from ${name}`;

    const data = await resend.emails.send({
      from: 'Moni Ahmeti Portfolio <onboarding@resend.dev>', // Update this if you have a verified domain
      to: ['business@moniahmeti.com'],
      subject: subject,
      html: `
        <h1>New Request Received</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
        <p><strong>Preferred Date:</strong> ${date || 'N/A'}</p>
        <p><strong>Service Interest:</strong> ${serviceName || service || 'General Inquiry'}</p>
        <br/>
        <h3>Additional Notes:</h3>
        <p>${notes || 'No notes provided.'}</p>
      `,
    });

    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('Resend Error:', error);
    return res.status(500).json({ success: false, message: 'Failed to send email' });
  }
}