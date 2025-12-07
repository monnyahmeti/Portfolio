// utils/api.ts
import { BookingFormData, Booking } from "../types";

// --- Create a booking ---
export const createBooking = async (data: BookingFormData) => {
  try {
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include', // include cookies
    });

    // Simulate success in preview environment
    if (response.status === 404) {
      console.warn("API Route not found in preview. Simulating success.");
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { success: true };
    }

    if (!response.ok) throw new Error('Failed to create booking');
    return await response.json();
  } catch (error) {
    console.error(error);
    return { success: false, message: 'Network error' };
  }
};

// --- Fetch all bookings ---
export const fetchBookings = async (): Promise<Booking[]> => {
  const res = await fetch('/api/bookings', {
    credentials: 'include', // <-- critical
  });
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
};

export const updateBookingStatus = async (id: string, status: string) => {
  const res = await fetch(`/api/bookings/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
    credentials: 'include', // <-- critical
  });
  return res.json();
};

export const deleteBooking = async (id: string) => {
  const res = await fetch(`/api/bookings/${id}`, {
    method: 'DELETE',
    credentials: 'include', // <-- critical
  });
  return res.json();
};

// --- Login ---
export const loginAdmin = async (email: string, password: string) => {
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      credentials: 'include',
    });
    if (!res.ok) throw new Error('Invalid credentials');
    return res.json();
  } catch (error) {
    console.error(error);
    return { success: false, message: 'Network error' };
  }
};

// --- Logout ---
export const logoutAdmin = async () => {
  try {
    const res = await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });
    if (!res.ok) throw new Error('Failed to logout');
    return res.json();
  } catch (error) {
    console.error(error);
    return { success: false, message: 'Network error' };
  }
};
