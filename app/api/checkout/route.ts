import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(req: NextRequest) {
  try {
    const { slotId, patient_name, patient_phone } = await req.json()

    if (!slotId || !patient_name || !patient_phone) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    const supabase = createAdminClient()

    // Verify slot exists and is available
    const { data: slot, error: slotError } = await supabase
      .from('slots')
      .select('*')
      .eq('id', slotId)
      .single()

    if (slotError || !slot) {
      return NextResponse.json({ error: 'Slot not found.' }, { status: 404 })
    }
    if (!slot.is_available) {
      return NextResponse.json({ error: 'This slot is no longer available.' }, { status: 400 })
    }

    // Insert pending booking
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .insert({ slot_id: slotId, patient_name, patient_phone, status: 'pending' })
      .select('id')
      .single()

    if (bookingError || !booking) {
      return NextResponse.json({ error: 'Failed to create booking.' }, { status: 500 })
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || `https://${req.headers.get('host')}`

    // Check if Stripe is configured
    const stripeKey = process.env.STRIPE_SECRET_KEY
    if (stripeKey && stripeKey.startsWith('sk_')) {
      const Stripe = (await import('stripe')).default
      const stripe = new Stripe(stripeKey)
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [{
          price_data: {
            currency: 'usd',
            product_data: { name: '60-Minute Therapy Session — Dr. Saad El Mahdy' },
            unit_amount: 10000,
          },
          quantity: 1,
        }],
        mode: 'payment',
        success_url: `${baseUrl}/confirmation/${booking.id}`,
        cancel_url: `${baseUrl}/book/${slotId}`,
        metadata: { booking_id: booking.id },
      })
      return NextResponse.json({ url: session.url })
    }

    // Placeholder: no Stripe yet — auto-confirm and redirect to confirmation
    await supabase
      .from('bookings')
      .update({ status: 'confirmed' })
      .eq('id', booking.id)
    await supabase
      .from('slots')
      .update({ is_available: false })
      .eq('id', slotId)

    return NextResponse.json({ url: `${baseUrl}/confirmation/${booking.id}` })
  } catch (err) {
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 })
  }
}
