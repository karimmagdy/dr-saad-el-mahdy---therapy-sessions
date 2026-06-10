import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(req: NextRequest) {
  const stripeKey = process.env.STRIPE_SECRET_KEY
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

  if (!stripeKey || !webhookSecret) {
    return NextResponse.json({ error: 'Stripe not configured.' }, { status: 400 })
  }

  try {
    const Stripe = (await import('stripe')).default
    const stripe = new Stripe(stripeKey)
    const body = await req.text()
    const signature = req.headers.get('stripe-signature') ?? ''

    let event: import('stripe').Stripe.Event
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch {
      return NextResponse.json({ error: 'Invalid signature.' }, { status: 400 })
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as import('stripe').Stripe.Checkout.Session
      const bookingId = session.metadata?.booking_id
      if (!bookingId) return NextResponse.json({ received: true })

      const supabase = createAdminClient()

      const { data: booking } = await supabase
        .from('bookings')
        .update({ status: 'confirmed', stripe_session_id: session.id })
        .eq('id', bookingId)
        .select('slot_id')
        .single()

      if (booking?.slot_id) {
        await supabase
          .from('slots')
          .update({ is_available: false })
          .eq('id', booking.slot_id)
      }
    }

    return NextResponse.json({ received: true })
  } catch {
    return NextResponse.json({ error: 'Webhook handler failed.' }, { status: 500 })
  }
}
