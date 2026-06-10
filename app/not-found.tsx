import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="text-center py-16">
      <h2 className="text-3xl font-bold text-slate-800 mb-3">Page Not Found</h2>
      <p className="text-slate-500 mb-6">We couldn't find what you were looking for.</p>
      <Link href="/" className="inline-block bg-blue-600 text-white font-medium px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
        Back to Home
      </Link>
    </div>
  )
}
