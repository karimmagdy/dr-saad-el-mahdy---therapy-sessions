import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { format, parseISO } from 'date-fns'
import { Calendar, Clock } from 'lucide-react'
import BookingForm from './BookingForm'

export const dynamic = 'force-dynamic'

export default async function BookPage({ params }: { params: { slotId: string } }) {
  const supabase = await createClient()
  const { data: slot, error } = await supabase
    .from('slots')
    .select('*')
    .eq('id', params.slotId)
    .single()

  if (error || !slot) notFound()
  if (!slot.is_available) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-slate-800 mb-3">Slot No Longer Available</h2>
        <p className="text-slate-500 mb-6">Someone just booked this slot. Please choose another time.</p>
        <a href="/" className="inline-block bg-blue-600 text-white font-medium px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">See Available Slots</a>
      </div>
    )
  }

  const dateStr = format(parseISO(slot.starts_at), 'EEEE, MMMM d, yyyy')
  const timeStr = format(parseISO(slot.starts_at), 'h:mm a')

  return (
    <div className="max-w-lg mx-auto">
      <a href="/" className="inline-flex items-center text-sm text-slate-500 hover:text-slate-700 mb-6 transition-colors">
        ← Back to all slots
      </a>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-3">Your Appointment</p>
        <div className="flex items-center gap-3 mb-2">
          <Calendar size={18} className="text-slate-400" />
          <span className="font-semibold text-slate-900 text-lg">{dateStr}</span>
        </div>
        <div className="flex items-center gap-3 mb-4">
          <Clock size={18} className="text-slate-400" />
          <span className="text-slate-700">{timeStr} · 60 minutes · $100</span>
        </div>
        <div className="bg-blue-50 rounded-xl px-4 py-3">
          <p className="text-sm text-blue-800 font-medium">Session with Dr. Saad El Mahdy</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-1">Enter Your Details</h2>
        <p className="text-slate-500 text-sm mb-6">We need your name and phone number to confirm your booking.</p>
        <BookingForm slotId={slot.id} />
      </div>
    </div>
  )
}
