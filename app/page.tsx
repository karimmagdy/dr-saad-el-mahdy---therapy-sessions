import { createClient } from '@/lib/supabase/server'
import type { Slot } from '@/types/index'
import { format, parseISO } from 'date-fns'
import Link from 'next/link'
import { Calendar, Clock, ChevronRight } from 'lucide-react'

export const dynamic = 'force-dynamic'

function groupByDate(slots: Slot[]): Record<string, Slot[]> {
  const groups: Record<string, Slot[]> = {}
  for (const slot of slots) {
    const dateKey = format(parseISO(slot.starts_at), 'yyyy-MM-dd')
    if (!groups[dateKey]) groups[dateKey] = []
    groups[dateKey].push(slot)
  }
  return groups
}

export default async function HomePage() {
  const supabase = await createClient()
  const { data: slots, error } = await supabase
    .from('slots')
    .select('*')
    .eq('is_available', true)
    .order('starts_at', { ascending: true })

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500">Unable to load slots. Please try again later.</p>
      </div>
    )
  }

  if (!slots || slots.length === 0) {
    return (
      <div className="text-center py-16">
        <Calendar className="mx-auto mb-4 text-slate-300" size={48} />
        <h2 className="text-xl font-semibold text-slate-700 mb-2">No Available Slots</h2>
        <p className="text-slate-500">There are no open appointments right now. Please check back soon.</p>
      </div>
    )
  }

  const grouped = groupByDate(slots as Slot[])

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Book a Session</h2>
        <p className="text-slate-600 text-base">Pick a time that works for you. Each session is 60 minutes and costs $100.</p>
      </div>

      <div className="space-y-8">
        {Object.entries(grouped).map(([dateKey, daySlots]) => (
          <div key={dateKey}>
            <div className="flex items-center gap-2 mb-3">
              <Calendar size={16} className="text-slate-400" />
              <h3 className="font-semibold text-slate-700 text-sm uppercase tracking-wide">
                {format(parseISO(dateKey), 'EEEE, MMMM d')}
              </h3>
            </div>
            <div className="space-y-3">
              {daySlots.map((slot) => (
                <Link
                  key={slot.id}
                  href={`/book/${slot.id}`}
                  className="flex items-center justify-between bg-white rounded-xl border border-slate-200 px-5 py-4 hover:border-blue-400 hover:shadow-md transition-all duration-150 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-50 rounded-lg p-2">
                      <Clock size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-lg">
                        {format(parseISO(slot.starts_at), 'h:mm a')}
                      </p>
                      <p className="text-sm text-slate-500">60-minute session · $100</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-green-50 text-green-700 font-medium px-2.5 py-1 rounded-full">Available</span>
                    <ChevronRight size={18} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
