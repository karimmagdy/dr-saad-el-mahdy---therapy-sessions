import { createAdminClient } from '@/lib/supabase/admin'
import { notFound } from 'next/navigation'
import { format, parseISO } from 'date-fns'
import { CheckCircle, Calendar, Clock, Phone, User } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function ConfirmationPage({ params }: { params: { bookingId: string } }) {
  const supabase = createAdminClient()
  const { data: booking, error } = await supabase
    .from('bookings')
    .select('*, slots(*)')
    .eq('id', params.bookingId)
    .single()

  if (error || !booking) notFound()

  const slot = booking.slots as { starts_at: string } | null
  if (!slot) notFound()

  const dateStr = format(parseISO(slot.starts_at), 'EEEE, MMMM d, yyyy')
  const timeStr = format(parseISO(slot.starts_at), 'h:mm a')

  return (
    <div className="max-w-lg mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <CheckCircle size={36} className="text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Booking Confirmed!</h2>
        <p className="text-slate-500">Your appointment has been booked successfully.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6 space-y-4">
        <h3 className="font-semibold text-slate-700 text-sm uppercase tracking-wide">Appointment Details</h3>

        <div className="flex items-center gap-3">
          <div className="bg-blue-50 rounded-lg p-2">
            <Calendar size={18} className="text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Date</p>
            <p className="font-semibold text-slate-900">{dateStr}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-blue-50 rounded-lg p-2">
            <Clock size={18} className="text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Time</p>
            <p className="font-semibold text-slate-900">{timeStr} · 60 minutes</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-blue-50 rounded-lg p-2">
            <User size={18} className="text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Patient Name</p>
            <p className="font-semibold text-slate-900">{booking.patient_name}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-blue-50 rounded-lg p-2">
            <Phone size={18} className="text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Phone</p>
            <p className="font-semibold text-slate-900">{booking.patient_phone}</p>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 mb-6">
        <p className="text-sm font-semibold text-amber-800 mb-1">📍 Please Arrive on Time</p>
        <p className="text-sm text-amber-700">Your session starts at {timeStr}. Please arrive a few minutes early. If you need to reschedule, please get in touch as soon as possible.</p>
      </div>

      <div className="text-center">
        <Link href="/" className="text-sm text-slate-400 hover:text-slate-600 transition-colors">
          Back to home
        </Link>
      </div>
    </div>
  )
}
