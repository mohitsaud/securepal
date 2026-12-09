import { NextResponse } from 'next/server';
import { sendServiceBookingEmail } from '@/lib/resend';

const formatTime = (time: string) => {
  if (!time) return '';
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const formattedHour = hour % 12 || 12;
  return `${formattedHour}:${minutes} ${ampm}`;
};

export async function POST(request: Request) {
  try {
    const formData = await request.json();
    const { name, organization, phone, email, bookingDate, bookingTime } = formData;

    const result = await sendServiceBookingEmail({
      name,
      organization,
      phone,
      email,
      bookingDate,
      bookingTimeFormatted: formatTime(bookingTime),
    });

    if (result.success) {
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { success: false, error: result.error ?? 'Failed to send email' },
      { status: 500 },
    );
  } catch (error) {
    console.error('Send email error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send email' },
      { status: 500 },
    );
  }
}
