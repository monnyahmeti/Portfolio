import type { NextApiRequest, NextApiResponse } from 'next';
import cookie from 'cookie';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();

  const { email, password } = req.body;

  if (email === 'admin@inclus.io' && password === 'Admin!2025') {
    // Set cookie
    res.setHeader('Set-Cookie', cookie.serialize('admin_auth', 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // must be true in prod
      sameSite: 'lax', // important for localhost
      maxAge: 60 * 60 * 24, // 1 day
      path: '/',
    }));

    console.log('[LOGIN API] Cookie set successfully');
    return res.status(200).json({ success: true });
  }

  return res.status(401).json({ message: 'Invalid credentials' });
}
