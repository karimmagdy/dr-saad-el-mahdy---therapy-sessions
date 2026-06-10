import Link from 'next/link'

export default function SlotNotFound() {
  return (
    <div className="text-center py-16">
      <h2 className="text-2xl font-bold text-slate-800 mb-3">Slot Not Found</h2>
      <p className="text-slate-500 mb-6">This appointment slot doesn't exist or has already been removed.</p>
      <Link href="/" className="inline-block bg-blue-600 text-white font-medium px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
        See Available Slots
      </Link>
    </div>
  )
}
