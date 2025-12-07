
import type { NextApiRequest, NextApiResponse } from 'next';
import { getServiceSupabase } from '../../../lib/supabase';
import { Resend } from 'resend';

const resend = new Resend('re_QYkoy1n9_AZptwdJbVCRtYf515rUjNjCq');

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const supabase = getServiceSupabase();

  // GET: List all bookings (Protected)
  if (req.method === 'GET') {
    // Basic auth check via cookie (simplified for this demo)
    // In production, use proper middleware or session validation
    const authCookie = req.cookies['admin_auth'];
    if (authCookie !== 'true') {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data);
  }

  // POST: Create new booking
  if (req.method === 'POST') {
    const { name, email, phone, date, notes, serviceName } = req.body;

    if (!name || !email || !serviceName) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    try {
      // 1. Store in Supabase
      const { data: booking, error: dbError } = await supabase
        .from('bookings')
        .insert([
          {
            name,
            email,
            phone,
            service: serviceName,
            preferred_date: date || null,
            notes,
            status: 'pending'
          }
        ])
        .select()
        .single();

      if (dbError) throw new Error(dbError.message);

      // 2. Send Email to Admin
      await resend.emails.send({
        from: 'Moni Ahmeti Portfolio <onboarding@resend.dev>',
        to: ['business@moniahmeti.com'],
        replyTo: 'moniahmeti28@gmail.com',
        subject: `New Booking: ${serviceName}`,
        html: `
          <h1>New Booking Request</h1>
          <p><strong>Service:</strong> ${serviceName}</p>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Date:</strong> ${date || 'Flexible'}</p>
          <p><strong>Notes:</strong> ${notes || 'None'}</p>
          <p><a href="${process.env.NEXT_PUBLIC_URL}/admin">View in Dashboard</a></p>
        `,
      });

      // 3. Send Confirmation to Client
      await resend.emails.send({
        from: 'Moni Ahmeti <onboarding@resend.dev>',
        to: [email],
        subject: 'Booking Confirmation - Moni Ahmeti',
        html: `
          <p>Hi ${name},</p>
          <p>Your booking request for <strong>${serviceName}</strong> has been successfully received.</p>
          <p>I will review the details and contact you shortly to confirm the appointment.</p>
          <br/>
          <p>Best regards,</p>
          <p><strong>Moni Ahmeti</strong><br/>Full Stack Engineer & Consultant</p>
        `,
      });

      return res.status(200).json({ success: true, booking });
    } catch (error: any) {
      console.error('Booking Error:', error);
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
