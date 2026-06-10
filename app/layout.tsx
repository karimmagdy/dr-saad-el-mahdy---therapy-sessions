import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dr. Saad El Mahdy — Therapy Sessions',
  description: 'Book a 60-minute therapy session with Dr. Saad El Mahdy. Simple online booking.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-800 antialiased">
        <header className="bg-white border-b border-slate-200 px-4 py-4">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-lg font-semibold text-slate-900">Dr. Saad El Mahdy</h1>
            <p className="text-sm text-slate-500">Therapy Sessions</p>
          </div>
        </header>
        <main className="max-w-2xl mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="max-w-2xl mx-auto px-4 py-8 text-center text-sm text-slate-400">
          <p>Sessions are 60 minutes · $100 per session</p>
          <p className="mt-1">Working hours: Sunday–Thursday, 4 PM – 9 PM</p>
        </footer>
      </body>
    </html>
  )
}
