
import type { NextApiRequest, NextApiResponse } from 'next';
import { getServiceSupabase } from '../../../lib/supabase';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const supabase = getServiceSupabase();
  const { id } = req.query;

  // Basic auth check
  const authCookie = req.cookies['admin_auth'];
  if (authCookie !== 'true') {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  // PATCH: Update status
  if (req.method === 'PATCH') {
    const { status } = req.body;
    const { data, error } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', id)
      .select();

    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data);
  }

  // DELETE: Remove booking
  if (req.method === 'DELETE') {
    const { error } = await supabase
      .from('bookings')
      .delete()
      .eq('id', id);

    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ success: true });
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
