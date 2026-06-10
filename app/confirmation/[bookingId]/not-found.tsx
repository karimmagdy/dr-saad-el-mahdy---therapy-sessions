import Link from 'next/link'

export default function BookingNotFound() {
  return (
    <div className="text-center py-16">
      <h2 className="text-2xl font-bold text-slate-800 mb-3">Booking Not Found</h2>
      <p className="text-slate-500 mb-6">We couldn't find this booking. Please contact us if you think this is a mistake.</p>
      <Link href="/" className="inline-block bg-blue-600 text-white font-medium px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
        Back to Home
      </Link>
    </div>
  )
}
